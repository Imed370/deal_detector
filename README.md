# deal_detector
An automatic tool for monitoring ebay offers based on user defined search profiles. Offers are judged for good deals based on natural language processing and price statistics. This project uses the official ebay API to  periodically fetch offers that match the search criteria. Users can receive notifications on good deals and check offers on a web based dashboard or on an android app.
<br>
<br>

# TODO
- Item Viablity Check
- Deal Detection
- Android App
- Add support for other item categories

# Table of Contents
- [Link to dashboard with example data](#live-view-of-dashboard-with-example-data)
- [Architecture Diagram](#architecture-and-workflow)  
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Docker Containers](#commands-to-manage-the-docker-containers-open-a-command-prompt-in-the-project-root)
  - [Python Environments](#to-work-on-one-of-the-python-environments-open-a-command-prompt-in-the-correct-folder)
  - [Open API Configuration](#open-api-configuration-for-dashboard-and-android-app)
- [Testing](#testing)
- [Deployment](#deployment)
- [License](#license)
<br>
<br>

# Live view of dashboard with example data
[Link](https://deal-detector-one.vercel.app)
<br>
<br>

# Architecture and Workflow
![image](images/deal_detection.png)
<br>
<br>

# Getting Started
This guide shows you how to set up a local copy of the project for development and testing.  
See deployment notes on how to deploy the project on a live system. 

## Prerequisites
- docker 
- python
- ebay developer account
- npm

## Installation
Create a .env file in the project root with these fields:
- POSTGRES_DB
- POSTGRES_USER
- POSTGRES_PASSWORD
- POSTGRES_HOST=db
- POSTGRES_PORT
- DATABASE_URL=postgresql://username:password@db:5432/databasename
- API_PORT
- EBAY_DEV_ID
- EBAY_CLIENT_SECRET
- EBAY_APP_ID
- EBAY_DEV_ID_SANDBOX
- EBAY_CLIENT_SECRET_SANDBOX 
- EBAY_APP_ID_SANDBOX
- EBAY_MARKETPLACE_ID
- REDIS_HOST=redis
- REDIS_PORT
- JWT_SECRET_KEY
<br>
<br>

### Commands to manage the docker containers (Open a command prompt in the project root)

To build and start the containers:
```
docker compose up
```
To destroy the containers:
```
docker compose down
or
docker compose down -v 
(this will delete the database volume)
```
To force a rebuild of the images before building the containers:
```
docker compose up --build
```
To start and stop the system:
```
docker compose start
docker compose stop
```

### To work on one of the python environments (Open a command prompt in the correct folder)
To create a virtual environment
```
python -m venv venv
```
To start and stop the environment
```
venv\Scripts\activate
venv\Scripts\deactivate
```
To install dependencies (after activating)
```
pip install -r requirements.txt
```
To export requirements list from pip (after activating)
```
pip freeze > requirements.txt
```
### React Setup
Go to dashboard folder and run:
```
npm install 
npm run dev
```
### Open Api Configuration for Dashboard and Android App
# Testing
## Unit tests for python containers
To run unit tests, go to the folder of a python component, and activate your virtual environment, then run:
```
python -m unittest discover -s tests
```
To add a test script, go to the tests folder and create a .py file that starts with "test", eg: test_example.py
# Deployment
# License


