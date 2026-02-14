from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
from datetime import datetime, timedelta
from functools import wraps

app = Flask(__name__)
CORS(app)
app.config['SECRET_KEY'] = 'ngo-transparency-secret-key-2026'

# In-memory storage (for demo - use database in production)
users = {
    "admin@ngo.com": {
        "password_hash": generate_password_hash("admin123"),
        "name": "Admin User",
        "role": "admin"
    },
    "user@ngo.com": {
        "password_hash": generate_password_hash("user123"),
        "name": "Test User",
        "role": "user"
    }
}

donations = []

# Authentication middleware
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({"message": "Token is missing"}), 401
        
        try:
            if token.startswith('Bearer '):
                token = token[7:]
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = data['user_email']
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Token has expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"message": "Invalid token"}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# ==================== AUTH ROUTES ====================

@app.route("/auth/register", methods=["POST"])
def register():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    name = data.get("name")
    
    if not email or not password or not name:
        return jsonify({"message": "Missing required fields"}), 400
    
    if email in users:
        return jsonify({"message": "Email already registered"}), 409
    
    users[email] = {
        "password_hash": generate_password_hash(password),
        "name": name,
        "role": "user"
    }
    
    return jsonify({"message": "User registered successfully"}), 201

@app.route("/auth/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    
    if not email or not password:
        return jsonify({"message": "Missing email or password"}), 400
    
    if email not in users:
        return jsonify({"message": "Invalid email or password"}), 401
    
    user = users[email]
    if not check_password_hash(user["password_hash"], password):
        return jsonify({"message": "Invalid email or password"}), 401
    
    # Generate JWT token
    token = jwt.encode({
        'user_email': email,
        'user_name': user['name'],
        'user_role': user['role'],
        'exp': datetime.utcnow() + timedelta(hours=24)
    }, app.config['SECRET_KEY'], algorithm='HS256')
    
    return jsonify({
        "message": "Login successful",
        "token": token,
        "user": {
            "email": email,
            "name": user['name'],
            "role": user['role']
        }
    }), 200

@app.route("/auth/verify", methods=["GET"])
@token_required
def verify_token(current_user):
    return jsonify({
        "message": "Token is valid",
        "user_email": current_user
    }), 200

# ==================== DONATION ROUTES ====================

@app.route("/donations", methods=["GET"])
@token_required
def get_donations(current_user):
    return jsonify(donations)

@app.route("/donations", methods=["POST"])
@token_required
def add_donation(current_user):
    data = request.json
    donation_record = {
        **data,
        "added_by": current_user,
        "created_at": datetime.utcnow().isoformat()
    }
    donations.append(donation_record)
    return jsonify({"message": "Donation added", "donation": donation_record}), 201

if __name__ == "__main__":
    app.run(debug=True)
