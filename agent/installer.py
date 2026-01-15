import subprocess

def install_tool(tool_id):
    command = [
        "winget", "install",
        "--id", tool_id,
        "--silent",
        "--accept-package-agreements",
        "--accept-source-agreements"
    ]

    result = subprocess.run(
        command,
        capture_output=True,
        text=True
    )

    output = result.stdout.lower() + result.stderr.lower()

    already_installed = (
        "already installed" in output or
        "no available upgrade" in output or
        "no newer package versions" in output
    )

    success = result.returncode == 0 or already_installed

    return {
        "tool": tool_id,
        "success": success,
        "already_installed": already_installed,
        "stdout": result.stdout,
        "stderr": result.stderr
    }
