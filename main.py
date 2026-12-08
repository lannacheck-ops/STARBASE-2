from flask import Flask, render_template, request, session, redirect, url_for
import random
import os
import json
import requests
from flask_pymongo import PyMongo
from dotenv import load_dotenv

from api.starGuess import fetch_stars, assignStarInfo, randomStarInfo
from api.spacecatalog import filtered_stars

load_dotenv()  # Load variables from .env and .flaskenv
db_name = os.getenv('DATABASE_NAME')
db_user = os.getenv('MONGODB_USERNAME')
db_pass = os.getenv('MONGODB_PASSWORD')
# print(db_user)


uri = os.getenv("MONGODB_URI")
uri = uri + f"/{db_name}?retryWrites=true&w=majority"

app = Flask(__name__)
app.config["MONGO_URI"] = uri
app.secret_key = 'Leon_Kennedy_Starbase'

mongo = PyMongo(app)
repoName = 'starbase_UserInfo'
@app.route('/')
def loginPage():
    return render_template('index.html')

@app.route('/welcomePage')
def welcomePage():
    return render_template('welcomePage.html')

@app.route('/passToFlask')
def passToFlask():
    searchField = request.args['input_name']
    try:
        results = mongo.db.starbase_UserInfo.find_one({"user_name": searchField})
        if results is None:          
            return ({"test-response": 'NO USER FOUND'})
        else:
            session['user_name']= request.args['input_name']
            session['score']= results['score']
            session['score_image']= results['score_image']
            return ({"test-response": results["user_name"]})
          #return the file name
        
    except Exception as e:
        print(e)
@app.route('/postUserAccount', methods = ['POST'])
def postUserAccount():
    
    dataToMongo = {
        'user_name': request.form['input_name'],
        'score': 0,
        'score_image': 0
        }
    try:
        userNameResult =  mongo.db.starbase_UserInfo.find_one({"user_name": request.form['input_name']})
        # If the username is not already in the database it can be added to the database
        if userNameResult is None:       
            res = mongo.db.starbase_UserInfo.insert_one(dataToMongo)
            session['user_name'] = dataToMongo['user_name']
            session['score'] = dataToMongo['score']
            session['score_image'] = dataToMongo['score_image']

            return {"response": dataToMongo['user_name']}
        # If the username already exists send already exists message
        else:
            return ({"response": 'USER ALREADY EXISTS'})
        
    
    except Exception as e:
        print(e)

@app.route('/stars', methods=["GET"])
def star_page():
    stars = filtered_stars
    query = request.args.get("search", "").strip()
    
    if query:
        stars = [
            star for star in filtered_stars 
            if any(query.lower() in str(value).lower()
               for value in star.values())
            ]
    return render_template("star_page.html", stars=stars, query=query)

@app.route('/updateScore')
def updateScore():
    try:
        updateScore =  mongo.db.starbase_UserInfo.find_one_and_update(
            {'user_name' :session['user_name']},
            {'$set':{'score': session['score'], 'score_image': session['score_image']}}
            )
        return ({'score': session['score'], 'score_image': session['score_image']})
          
        
    except Exception as e:
        print(e)
@app.route('/assignments')
def assignments():
    # session.clear()
    # redacted_fields = None
    if 'starMatch' not in session:
         session['starMatch'] = False
        
    # If there is a random star in session set the randomstar to that session key
    if 'randomStar' in session:
         randomStarInfoCopy = session['randomStar']
    # If there is no random star generated in the sesssion create a new one
    else:
        # Choose a random star from the filtered star list
        randomStar = random.choice(filtered_stars)
        
        assignStarInfo(randomStar)
        # Update the random star information 
        randomStarInfoCopy = randomStarInfo.copy()
        # Save the info in a session's key
        session['randomStar'] = randomStarInfoCopy

    # The four characteristics that can be redacted
    redactable_fields = ["colour", "distance", "constellation", "brightness"]

    # If the redacted fields key exists in session set that key value to the redacted fields variable
    if 'redacted_fields' in session:
        redacted_fields = session['redacted_fields']
    # If the key doesnt exist set the redacted field to randomly select 2 characteristics
    else:
        redacted_fields = random.sample(redactable_fields, 2)
        session['redacted_fields'] = redacted_fields
    app.logger.info(session['starMatch'])
    return render_template("assignments.html", randomStar= randomStarInfoCopy, redactedFields=redacted_fields, starMatch = session['starMatch'])


@app.route('/submitAssignments')
def submit_assignments():
    if 'submittedNames' in session:
        session['submittedNames'] = session['submittedNames']
    else:
         session['submittedNames'] = []

    session['submittedNames'].append(request.args['input_name'])
    currentGuess = request.args['input_name']
    if session['randomStar']['name'].lower() == currentGuess.lower():
        starMatch = True
        session['score'] += 1
    else:
        starMatch = False
    app.logger.info(session['submittedNames'], starMatch)
    session['starMatch'] = starMatch
    return ({'assignmentDone': starMatch, 'starName': session['randomStar']['name']})


@app.route('/submitImageAssignments')
def submit_image_assignments():
    colourMatch = False
    brightnessMatch = False
    descriptionMatch = False
    if 'submittedColours' in session:
        session['submittedColours'] = session['submittedColours']
    else:
        session['submittedColours'] = []


    session['submittedColours'].append(request.args['star_colour'])
    colourGuess = request.args['star_colour']

    if session['randomStar']['colour'].lower() == colourGuess.lower():
        colourMatch = True
    else:
        colourMatch = False

    brightnessGuess = request.args['star_brightness']      
    if session['randomStar']['brightness'].lower() == brightnessGuess.lower():
        brightnessMatch = True
    else:
        brightnessMatch = False
    if brightnessMatch and colourMatch:
        descriptionMatch = True
        session['score_image'] +=1
    app.logger.info(session['submittedColours'], colourMatch)
    session['colourMatch'] = colourMatch
    return ({'assignmentDone': descriptionMatch, 'starColor': session['randomStar']['colour'], 'starBrightness': session['randomStar']['brightness'] , 'brightnessMatch': brightnessMatch, 'colourMatch': colourMatch})

@app.route('/fetchScoreData')
def fetchScoreData():
    result = mongo.db.starbase_UserInfo.find().sort("score",-1)
    return({'result': result})

@app.route('/fetchImageScoreData')
def fetchImageScoreData():
    result = mongo.db.starbase_UserInfo.find().sort("score_image",-1)
    return({'result': result})

@app.route('/assignmentsDone', methods = ['POST'])
def did_assignments():
    data = request.get_json()
    filePath="userDatafiles/starInputData.json"
    if os.path.exists(filePath):
        jsonFile = ""
        app.logger.info("file exists")
        jsonFile = open(filePath, "r")
        submittedNamesList = []
        submittedNamesList = json.load(jsonFile)
        submittedNamesList.append(session['submittedNames'])
        jsonFile.close()
        jsonFile_write = open(filePath, "w")
        json.dump(submittedNamesList, jsonFile_write, indent =4)
        jsonFile_write.close()
        
    else:
        app.logger.info("file not exists")
        #open file for writing
        jsonFile = open(filePath, "w")
        inputedNamesList = [session['submittedNames']]
        json.dump(inputedNamesList, jsonFile, indent =4)
        jsonFile.close()

    button_clicked = data.get('buttonClicked')

    if button_clicked and session.get('starMatch'):

        session['starMatch'] = False
        session.pop('randomStar')
        session.pop('redacted_fields')
        session.pop('submittedNames')
        
    return '', 204
@app.route('/imageAssignmentsDone')
def did_image_assignments():
    session['starMatch'] = False
    session.pop('randomStar')
    session.pop('randomImageIndex')
    return '', 204
@app.route('/menu')
def menu():
    return render_template('menu.html')
@app.route('/imageWelcomePage')
def imageWelcomePage():
    return render_template('imageWelcomePage.html')
@app.route('/getStarImage')
def getStarImage():
    starColours = ['red', 'orange', 'yellow-white', 'yellow', 'blue-white', 'blue', 'white']
    starMag = ['Dim', 'Moderately Bright', 'Bright', 'Very Bright']
# If there is a random star in session set the randomstar to that session key
    if 'randomStar' in session:
         randomStarInfoCopy = session['randomStar']
         
    # If there is no random star generated in the sesssion create a new one
    else:
        # Choose a random star from the filtered star list
        randomStar = random.choice(filtered_stars)
        assignStarInfo(randomStar)
        # Update the random star information 
        randomStarInfoCopy = randomStarInfo.copy()
        # Save the info in a session's key
        session['randomStar'] = randomStarInfoCopy

    if 'randomImageIndex' in session:
     randomIndex = session['randomImageIndex']

    else:
       randomIndex = random.randint(0, 5)
       session['randomImageIndex'] = randomIndex
    # Stores the Nasa base search url
    base_url = 'https://images-api.nasa.gov/search'
    # Request the url from the NASA API using the user's input as a query
    url_NASA_image = requests.get(base_url, params={'q': session['randomStar']['colour'].lower() + ' ' + 'star' , 'media_type': 'image'})
    app.logger.info(f'STAR: {session['randomStar']['brightness'].lower()}' )
    app.logger.info(f'URL: {url_NASA_image}' )
    #   # Store data as a JSON file (a python dictionary)
    data = url_NASA_image.json()
    # app.logger.info(data)
    firstEl = data['collection']['items'][randomIndex]
    # # Get the first image in the links list
    imgFromNasa = firstEl['links'][0]['href']
    # app.logger.info(imgFromNasa)
    # # Replace the empty space to with 20% to follow url syntax
    imgFromNasa.replace(' ', '20%')
    return render_template("imageAssignment.html",imgPath = imgFromNasa, starColours = starColours, starBrightness = starMag)
app.run(debug=True)