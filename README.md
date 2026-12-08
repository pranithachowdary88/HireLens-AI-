# 🚀 HireLens AI – Student Placement Prediction & Readiness Platform

An AI-powered placement intelligence platform that predicts student placement outcomes using academic performance, technical skills, aptitude, communication skills, internships, and project experience.

**Live Demo:** https://hire-lens-ai-lemon.vercel.app/  
**Backend API:** https://hirelens-ai-api-pranitha.onrender.com  
**API Documentation:** https://hirelens-ai-api-pranitha.onrender.com/docs

---

## 📌 Project Overview

HireLens AI is a machine learning-based platform designed to help students understand their placement readiness and evaluate their chances of getting placed.

The system analyzes multiple student parameters and uses a trained machine learning model to generate placement predictions.

The platform aims to help students identify their strengths, understand their current preparation level, and make informed decisions about improving their employability.

## 🎯 Key Features

- **Placement Prediction:** Predicts whether a student is likely to get placed.
- **Readiness Analysis:** Evaluates important academic and technical parameters.
- **Academic Evaluation:** Considers CGPA and backlogs.
- **Technical Skill Assessment:** Evaluates coding skills, DSA, and machine learning knowledge.
- **Aptitude Analysis:** Considers aptitude performance.
- **Communication Assessment:** Includes communication skills.
- **Experience Evaluation:** Considers internships, projects, certifications, and hackathons.
- **REST API Integration:** Connects the frontend with the machine learning backend.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, TypeScript |
| Frontend Build Tool | Vite |
| Backend | Python, FastAPI |
| Machine Learning | Scikit-learn, XGBoost |
| Data Processing | Pandas, NumPy |
| Model Storage | Joblib |
| API Communication | REST API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## 🧠 Machine Learning Workflow

1. Collect student academic and skill-related information.
2. Process and prepare input features.
3. Pass student information to the trained ML model.
4. Generate placement probability using `predict_proba()`.
5. Classify the prediction:
   - Probability ≥ 50% → Placed
   - Probability < 50% → Not Placed
6. Return the prediction result through the FastAPI backend.
7. Display the result on the frontend dashboard.

## 📊 Input Features

The model uses the following student attributes:

| Feature | Description |
|---|---|
| Branch | Student's academic branch |
| CGPA | Cumulative Grade Point Average |
| Backlogs | Number of active back
