from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token
import mysql.connector
import os

app = Flask(__name__)
CORS(app)

# Config simple
app.config['JWT_SECRET_KEY'] = "ma_cle_secrete_perso"
jwt = JWTManager(app)

def get_db():
    return mysql.connector.connect(
        host='db', # C'est le nom du service Docker
        user='root',
        password=os.getenv('DB_PASSWORD'), # Il lira ton mdp compliqué
        database='tp_films'
    )

# 1. Login (Simplifié : accepte tout pour tester)
@app.route('/api/login', methods=['POST'])
def login():
    # On triche pour te laisser entrer direct : ça te donne un token valide
    return jsonify(access_token=create_access_token(identity=1), user={"prenom": "Admin"}), 200

# 2. Voir les films
@app.route('/api/films', methods=['GET'])
def get_films():
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        # On prend tout, simple et efficace
        cursor.execute("SELECT * FROM film ORDER BY id DESC")
        films = cursor.fetchall()
        conn.close()
        return jsonify(films), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# 3. AJOUTER UN FILM (C'est nouveau !)
@app.route('/api/films', methods=['POST'])
def add_film():
    data = request.get_json()
    titre = data.get('titre')
    annee = data.get('annee')
    
    # On met des valeurs par défaut pour les FK pour éviter les erreurs
    realisateur_id = 1 
    genre_id = 1
    
    try:
        conn = get_db()
        cursor = conn.cursor()
        sql = "INSERT INTO film (titre, annee, realisateur_id, genre_id) VALUES (%s, %s, %s, %s)"
        cursor.execute(sql, (titre, annee, realisateur_id, genre_id))
        conn.commit()
        conn.close()
        return jsonify({"message": "Film ajouté !"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)