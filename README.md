# Kubernetes Cluster with Monitoring (Beginner Guide)

This project helps you set up a local Kubernetes cluster using **Minikube**, deploy a **Node.js** app, and monitor it with **Prometheus** and **Grafana**.

## 📂 Project Structure
- **/app**: Contains the Node.js source code and Dockerfile.
- **/k8s**: Kubernetes files to deploy the Node.js app.
- **/monitoring**: Kubernetes files for Prometheus and Grafana.

---

## 🚀 How to Run (Step-by-Step)

### Prerequisites
You need **Docker**, **Minikube**, and **kubectl** installed.

### Step 1: Start Minikube
Open your terminal (PowerShell/CMD) and run:
```bash
minikube start
```

### Step 2: Build the Docker Image
Tell Minikube to use your local Docker images (so you don't need to push to Docker Hub):
```bash
minikube docker-env | Invoke-Expression  # For PowerShell
# OR for CMD: @FOR /f "tokens=*" %i IN ('minikube docker-env') DO @%i
```
Now build the image inside Minikube:
```bash
cd app
docker build -t node-microservice:latest .
cd ..
```

### Step 3: Deploy the App
Apply the configuration files to start your app:
```bash
kubectl apply -f k8s/
```
Verify it's running:
```bash
kubectl get pods
```

### Step 4: Deploy Monitoring (Prometheus & Grafana)
Apply the monitoring configurations:
```bash
kubectl apply -f monitoring/
```

### Step 5: Access the Services
Since we are using `NodePort`, we can ask Minikube for the URLs:

1.  **Node.js App**: `minikube service node-app-service --url`
2.  **Prometheus**: `minikube service prometheus-service --url`
3.  **Grafana**: `minikube service grafana-service --url`

Open the Grafana URL in your browser to see the dashboard!

---

## 🛠️ Things You Can Work On (Developer Zone)

Now that the base is ready, here is how you can expand it:

### 1. Modify the App (`app/server.js`)
*   **Change the Logic**: currently, it just says "Hello". Make it return a JSON object or do some math.
*   **Add More Metrics**: We currently count "Total Requests".
    *   *Challenge*: Add a `Histogram` metric to measure how long requests take (latency).

### 2. Play with Kubernetes (`k8s/deployment.yaml`)
*   **Scale Up**: Change `replicas: 2` to `replicas: 5`. Apply changes (`kubectl apply -f k8s/`) and watch 5 pods appear.
*   **Break It**: Try changing the `image` to something that doesn't exist and see how Kubernetes reports the error.

### 3. Customize Grafana
*   **New Dashboards**: Don't just verify it works. Try creating a pie chart showing which API routes are visited most often (e.g., `/` vs `/favicon.ico`).

---

## 🏗️ Implementation Details

### Goal Description
Orchestrate a local Kubernetes cluster using Minikube, deploy a Node.js microservice, and integrate Prometheus and Grafana for real-time monitoring.

### Technical Components

#### 1. Microservice Application (`/app`)
- **Node.js Server**: A simple API that returns "Hello Kubernetes".
- **Metrics Endpoint**: Add `/metrics` endpoint using `prom-client` to expose data for Prometheus.
- **Dockerfile**: To containerize the application for the cluster.

#### 2. Kubernetes Manifests (`/k8s`)
- **deployment.yaml**: Defines how to run the Node.js pods.
- **service.yaml**: Exposes the Node.js app inside the cluster.

#### 3. Monitoring Stack (`/monitoring`)
- **Prometheus**:
    - `prometheus-config.yaml`: Configuration to scrape the Node.js app.
    - `prometheus-deployment.yaml`: Run Prometheus in the cluster.
- **Grafana**:
    - `grafana-deployment.yaml`: Run Grafana for visualization.

---

## 🚶 Walkthrough & Verification

### What We Built
1.  **Node.js Microservice**: A simple API with a `/metrics` endpoint.
2.  **Kubernetes Deployment**: Runs 2 replicas of the app for high availability.
3.  **Prometheus**: Scrapes metrics from the app every 5 seconds.
4.  **Grafana**: Visualizes the metrics.

### Validation Steps
1.  **Check Pods**:
    Run `kubectl get pods` to see all containers running (node-app, prometheus, grafana).

2.  **Check Metrics**:
    Access the Node.js app URL (get it via `minikube service node-app-service --url`) and go to `/metrics`. You should see text data like `# HELP http_requests_total`.

3.  **Visualize**:
    - Open Grafana (`minikube service grafana-service --url`).
    - Login (default: admin/admin).
    - Add **Prometheus** as a data source (URL: `http://prometheus-service:9090`).
    - Create a dashboard and query `http_requests_total`.

### Troubleshooting
- **ImagePullBackOff**: Ensure you ran the `minikube docker-env` command before building.
- **Pending Pods**: Check if Minikube has enough resources (`minikube start --memory 4096`).

---

## ✅ Task List

- [x] Project Initialization
    - [x] Create project directory `Kubernetes-Monitoring-Project`
    - [x] Create `implementation_plan.md`
- [x] Microservice Development
    - [x] Create Node.js App (server.js, package.json)
    - [x] Dockerize App (Dockerfile)
- [x] Kubernetes Orchestration
    - [x] Create Deployment Manifest (`deployment.yaml`)
    - [x] Create Service Manifest (`service.yaml`)
- [x] Monitoring Setup (Prometheus & Grafana)
    - [x] Create Prometheus Config & Deployment
    - [x] Create Grafana Deployment
- [x] Verification & Guide
    - [x] Create beginner-friendly `README.md`
    - [x] Create `walkthrough.md`





# 🗣️ How to Explain This Project (Beginner Guide)

Use this guide when you are explaining your project to an interviewer, a friend, or presenting it.

## 1. The "One-Liner" Pitch
> "I built a **Self-Healing, Monitored Microservice**. I used **Kubernetes** to manage the application and **Prometheus & Grafana** to visualize its performance in real-time."

---

## 2. The Simple Analogy (The "Restaurant" Metaphor)
If you need to explain this to someone non-technical, use this:

*   **The App (Node.js)**: This is the **Cook**. It makes the food (handles requests).
*   **Kubernetes**: This is the **Restaurant Manager**.
    *   If a Cook gets sick (crashes), the Manager hires a new one instantly (Auto-restart).
    *   If the restaurant gets busy, the Manager hires more Cooks (Scaling).
*   **Prometheus**: This is the **Clipboard Guy**. He walks around every 5 seconds and notes down how many burgers were served (Metrics collection).
*   **Grafana**: This is the **TV Dashboard** in the office. It takes the clipboard data and draws nice charts so the owner knows if the kitchen is on fire.

---

## 3. Technical Explanation (For Interviews)

**"Here is the workflow of my project:"**
1.  **Containerization**: "I packaged my Node.js app using **Docker** so it runs exactly the same anywhere."
2.  **Orchestration**: "I deployed it on a local **Minikube** cluster. I created a **Deployment** to manage the Pods and a **Service** to expose them."
3.  **Observability**: "I implemented the `prom-client` library in my code to expose custom metrics. Prometheus scrapes these metrics, and Grafana visualizes them."

---

## 4. Live Demo Script (Show off your work!)
1.  **Show the Code**: Open `app/server.js`. Point to the `/metrics` route.
    *   *Say*: "This is the custom endpoint I exposed for monitoring."
2.  **Show the Cluster**: Run `kubectl get pods`.
    *   *Say*: "You can see my app running alongside the monitoring tools."
3.  **Show the "Healing"**:
    *   Delete a pod: `kubectl delete pod <node-app-xxx>`
    *   Run `kubectl get pods` quickly.
    *   *Say*: "See? Kubernetes noticed the app died and created a new one immediately."
4.  **Show the Data**: Open Grafana.
    *   Hit your app URL a few times to generate traffic.
    *   Show the graph going up.
    *   *Say*: "This shows real-time traffic coming into my system."
