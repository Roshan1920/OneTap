from flask import Flask, request, jsonify
from flask_cors import CORS
import json

from installer import install_tool, install_multiple_tools

app = Flask(__name__)
CORS(app)   

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "agent running"})

@app.route("/install", methods=["POST"])
def install():
    data = request.get_json(force=True, silent=True) or {}
    tool_id = data.get("tool_id")

    if not tool_id:
        return jsonify({
            "success": False,
            "error": "tool_id is required"
        }), 400

    result = install_tool(tool_id)
    return jsonify(result)


@app.route("/install-role", methods=["POST"])
def install_role():
    data = request.get_json(force=True, silent=True) or {}
    role_key = data.get("role")

    if not role_key:
        return jsonify({
            "success": False,
            "error": "role is required"
        }), 400

    try:
        with open("roles.json", "r") as f:
            roles = json.load(f)
    except Exception as e:
        return jsonify({
            "success": False,
            "error": f"Failed to load roles.json: {str(e)}"
        }), 500

    role = roles.get(role_key)

    if not role:
        return jsonify({
            "success": False,
            "error": "Invalid role"
        }), 400

    tool_ids = role.get("tools", [])
    results = install_multiple_tools(tool_ids)

    return jsonify({
        "role": role_key,
        "tools_count": len(tool_ids),
        "results": results
    })


if __name__ == "__main__":
    app.run(port=5000)
