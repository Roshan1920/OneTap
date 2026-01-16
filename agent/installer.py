import subprocess
from time import sleep


def install_tool(tool_id):
    """
    Installs a single tool using winget.
    Handles already-installed cases gracefully.
    """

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

    output = (result.stdout + result.stderr).lower()

    already_installed = (
        "already installed" in output or
        "no available upgrade" in output or
        "no newer package versions" in output
    )

    success = (result.returncode == 0) or already_installed

    return {
        "tool": tool_id,
        "success": success,
        "already_installed": already_installed,
        "stdout": result.stdout,
        "stderr": result.stderr
    }


def install_multiple_tools(tool_ids):
    """
    Installs multiple tools sequentially.
    Returns result per tool.
    """

    results = []

    for tool_id in tool_ids:
        result = install_tool(tool_id)
        results.append(result)

        # Small delay to avoid winget conflicts
        sleep(2)

    return results
