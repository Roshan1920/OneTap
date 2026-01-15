from flask import Flask, request, jsonify
from installer import install_tool

app = Flask(__name__)

@app.route("/install", methods=["POST"])
def install():
    data = request.json or {}
    tool_id = data.get("tool_id")

    if not tool_id:
        return jsonify({
            "success": False,
            "error": "tool_id is required"
        }), 400

    result = install_tool(tool_id)
    return jsonify(result)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "agent running"})

if __name__ == "__main__":
    app.run(port=5000)
