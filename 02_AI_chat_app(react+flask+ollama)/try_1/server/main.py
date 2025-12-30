from flask import Flask, request, jsonify
from flask_cors import CORS
from ollama import chat, ChatResponse

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

@app.route("/ai", methods=["POST"])
def ai():
    try:
        request_json = request.get_json()
        if request_json and "message" in request_json:
            response: ChatResponse = chat(model="qwen3:4b", messages=[
                {
                    'role': 'user',
                    'content': request_json["message"]
                }
            ])
            return jsonify({"reply": response.message.content})
        else:
            return jsonify({"reply": "Error: Missing 'message' in request body!"})
    except Exception as e:
        print(f'Error: {e}')
        return jsonify({"reply": f"Error: {e}"})
    
if __name__ == "__main__":
    app.run(debug=True, port=5001)