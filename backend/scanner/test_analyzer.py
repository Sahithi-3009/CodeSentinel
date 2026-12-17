
from analyzer import analyze_python_code
from analyzer import run_detect_secrets

code = """
import os
import random
import subprocess
import pickle
import hashlib

password = "admin123"

eval(user_input)

os.system("dir")

query = "SELECT * FROM users" + user_input

otp = random.randint(100000, 999999)

subprocess.call("dir", shell=True)

data = pickle.loads(user_data)

hashlib.md5(b"password")
"""

results = analyze_python_code(code)

print("Total combined findings:", len(results))

for finding in results:
    print("-------------------------")
    print("Rule:", finding["rule"])
    print("Severity:", finding["severity"])
    print("Line:", finding["line"])
    print("Message:", finding["message"])
    print("Source:", finding.get("source", "Custom AST"))


test_secret_code = """
API_KEY = "EXAMPLE_API_KEY_123456789"
AWS_SECRET_ACCESS_KEY = "EXAMPLE_SECRET_123456789"
password = "admin123"
"""

secret_findings = run_detect_secrets(test_secret_code)

print("\nDETECT-SECRETS TEST")
print("Total secret findings:", len(secret_findings))

for finding in secret_findings:
    print(finding)
