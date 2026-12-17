
import ast
import json
import os
import subprocess
import sys
import tempfile

# RULE 1: Detect hardcoded credentials
def detect_hardcoded_credentials(source_code):

    findings = []

    try:
        tree = ast.parse(source_code)
    except SyntaxError:
        return findings

    keywords = ["password", "secret", "api_key"]

    for node in ast.walk(tree):

        if isinstance(node, ast.Assign):

            for target in node.targets:

                if isinstance(target, ast.Name):

                    variable_name = target.id.lower()

                    if any(keyword in variable_name for keyword in keywords):

                        if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):

                            findings.append({
                                "rule": "Hardcoded Credentials",
                                "severity": "High",
                                "variable": target.id,
                                "line": node.lineno,
                                "message": "Potential hardcoded credential detected."
                            })

        if isinstance(node, ast.Dict):

            for key, value in zip(node.keys, node.values):

                if isinstance(key, ast.Constant) and isinstance(key.value, str):

                    key_name = key.value.lower()

                    if any(keyword in key_name for keyword in keywords):

                        if isinstance(value, ast.Constant) and isinstance(value.value, str):

                            findings.append({
                                "rule": "Hardcoded Credentials",
                                "severity": "High",
                                "variable": key.value,
                                "line": value.lineno,
                                "message": "Potential hardcoded credential detected inside dictionary."
                            })

    return findings


# RULE 2: Detect dangerous eval() and exec()
def detect_dangerous_execution(source_code):

    findings = []

    try:
        tree = ast.parse(source_code)
    except SyntaxError:
        return findings

    for node in ast.walk(tree):

        if isinstance(node, ast.Call):

            if isinstance(node.func, ast.Name):

                if node.func.id in ["eval", "exec"]:

                    findings.append({
                        "rule": "Dangerous Dynamic Execution",
                        "severity": "High",
                        "function": node.func.id,
                        "line": node.lineno,
                        "message": "Use of eval() or exec() can execute dynamically supplied Python code."
                    })

    return findings


# RULE 3: Detect unsafe shell execution
def detect_unsafe_shell_execution(source_code):

    findings = []

    try:
        tree = ast.parse(source_code)
    except SyntaxError:
        return findings

    for node in ast.walk(tree):

        if isinstance(node, ast.Call):

            if isinstance(node.func, ast.Attribute):

                if isinstance(node.func.value, ast.Name):

                    if (node.func.value.id == "os"
                            and node.func.attr == "system"):

                        findings.append({
                            "rule": "Unsafe Shell Execution",
                            "severity": "High",
                            "function": "os.system",
                            "line": node.lineno,
                            "message": "os.system() executes commands through the operating system shell."
                        })
    return findings


# RULE 4: Detect potential SQL query concatenation
def detect_sql_concatenation(source_code):

    findings = []

    try:
        tree = ast.parse(source_code)
    except SyntaxError:
        return findings

    for node in ast.walk(tree):

        if isinstance(node, ast.BinOp):

            if isinstance(node.op, ast.Add):

                # Check whether either side contains an SQL query string
                operands = [node.left, node.right]

                for operand in operands:

                    if isinstance(operand, ast.Constant) and isinstance(operand.value, str):

                        query = operand.value.lower()

                        if any(keyword in query for keyword in
                               ["select ", "insert ", "update ", "delete "] ):

                            findings.append({
                                "rule": "Potential SQL Injection",
                                "severity": "High",
                                "line": node.lineno,
                                "message": "SQL query string concatenation detected. Use parameterized queries."
                            })

                            break

    return findings



# RULE 5: Detect insecure random number generation
def detect_insecure_random(source_code):

    findings = []

    try:
        tree = ast.parse(source_code)
    except SyntaxError:
        return findings

    insecure_functions = [
        "random",
        "randint",
        "randrange",
        "choice",
        "choices",
        "uniform"
    ]

    for node in ast.walk(tree):

        if isinstance(node, ast.Call):

            if isinstance(node.func, ast.Attribute):

                if isinstance(node.func.value, ast.Name):

                    if (node.func.value.id == "random"
                            and node.func.attr in insecure_functions):

                        findings.append({
                            "rule": "Insecure Random Generation",
                            "severity": "Medium",
                            "function": "random." + node.func.attr,
                            "line": node.lineno,
                            "message": "The random module is not suitable for security-sensitive values. Use the secrets module instead."
                        })

    return findings



# MAIN FUNCTION: Run AST and Bandit analysis

def analyze_python_code(source_code):
    all_findings = []

    # Custom AST analysis
    all_findings.extend(detect_hardcoded_credentials(source_code))
    all_findings.extend(detect_dangerous_execution(source_code))
    all_findings.extend(detect_unsafe_shell_execution(source_code))
    all_findings.extend(detect_sql_concatenation(source_code))
    all_findings.extend(detect_insecure_random(source_code))

    # External security analysis tools
    all_findings.extend(run_bandit(source_code))
    all_findings.extend(run_detect_secrets(source_code))

    return all_findings


# BANDIT: Run additional Python security checks
def run_bandit(source_code):

    findings = []
    temp_path = None

    try:
        # Create a temporary Python file
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            encoding="utf-8",
            delete=False
        ) as temp_file:

            temp_file.write(source_code)
            temp_path = temp_file.name

        # Run Bandit without executing the uploaded Python code
        result = subprocess.run(
            [
                sys.executable,
                "-m",
                "bandit",
                "-f",
                "json",
                "-q",
                temp_path
            ],
            capture_output=True,
            text=True,
            timeout=30
        )

        # Bandit returns 1 when it finds issues
        if result.returncode not in (0, 1):
            raise RuntimeError(result.stderr or "Bandit execution failed.")

        report = json.loads(result.stdout)

        # Convert Bandit results into our findings format
        for issue in report.get("results", []):

            findings.append({
                "rule": "Bandit: " + issue["test_id"] + " - " + issue["test_name"],
                "severity": issue["issue_severity"].title(),
                "line": issue["line_number"],
                "message": issue["issue_text"],
                "source": "Bandit"
            })

        return findings

    finally:
        # Delete the temporary file
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)




# DETECT-SECRETS: Find potential exposed secrets
def run_detect_secrets(source_code):
    findings = []
    temp_path = None

    try:
        # Create a temporary Python file
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            encoding="utf-8",
            delete=False
        ) as temp_file:
            temp_file.write(source_code)
            temp_path = temp_file.name

        # Run detect-secrets on the temporary file
        result = subprocess.run(
            [
                sys.executable,
                "-m",
                "detect_secrets",
                "scan",
                temp_path
            ],
            capture_output=True,
            text=True,
            timeout=30
        )

        if result.returncode != 0:
            raise RuntimeError(
                result.stderr or "detect-secrets execution failed."
            )

        report = json.loads(result.stdout)

        # Extract detected secrets without exposing their values
        for file_results in report.get("results", {}).values():
            for issue in file_results:
                findings.append({
                    "rule": "Potential Secret: " + issue["type"],
                    "severity": "Medium",
                    "line": issue["line_number"],
                    "message": (
                        "Potential exposed secret detected. "
                        "Verify whether it is genuine."
                    ),
                    "source": "detect-secrets"
                })

        return findings

    finally:
        # Delete the temporary file
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
