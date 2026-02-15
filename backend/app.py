from flask import Flask, jsonify, request
from flask_cors import CORS
import os

app = Flask(__name__)

# Configure CORS for production
CORS(app, resources={
    r"/api/*": {
        "origins": os.getenv("CORS_ORIGINS", "*"),
        "methods": ["GET", "POST", "PUT", "DELETE"],
        "allow_headers": ["Content-Type"]
    }
})

# In-memory storage (replace with database for production)
donations = []

@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "message": "NGO Transparency API is running"}), 200

@app.route("/api/donations", methods=["GET"])
def get_donations():
    return jsonify(donations), 200

@app.route("/api/donations", methods=["POST"])
def add_donation():
    try:
        data = request.json
        if not data:
            return jsonify({"error": "No data provided"}), 400
        donations.append(data)
        return jsonify({"message": "Donation added successfully", "data": data}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "Endpoint not found"}), 404

@app.errorhandler(500)
def server_error(error):
    return jsonify({"error": "Internal server error"}), 500

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_ENV", "production") == "development"
    app.run(host="0.0.0.0", port=port, debug=debug)

