
import subprocess
import pickle
import hashlib

password = "admin123"

def run_command():
    subprocess.call("dir", shell=True)

def load_data(data):
    return pickle.loads(data)

def hash_password(value):
    return hashlib.md5(value.encode()).hexdigest()
