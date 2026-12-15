# DevOps & Deployment Hands-on Assignment 4

## Student Details
Name: Avni Vernekar
Project: Service Status Dashboard

## 1. Project Overview
Developed and deployed a Service Status Dashboard
using HTML, CSS, and JavaScript.

The dashboard displays service availability,
supports status filtering, and allows users
to report incidents.

## 2. Technologies Used
- HTML
- CSS
- JavaScript
- GitHub
- GitHub Actions
- GitHub Pages
- YAML

## 3. CI/CD Pipeline
Configured GitHub Actions to automatically
validate and deploy the website.

Validation checks include:
- Required HTML, CSS, and JavaScript files
- Dashboard heading
- Incident form
- JavaScript syntax

## 4. Run 1 - Successful Deployment
Result: PASSED

The initial dashboard was successfully
validated and deployed using GitHub Actions.

## 5. Run 2 - Intentional Failure
Result: FAILED AS EXPECTED

Modified the incident form ID to intentionally
trigger a validation failure.

The validation job failed, and the deployment
job was skipped.

The previously deployed website remained available.

## 6. Run 3 - Successful Recovery
Result: PASSED

Corrected the incident form ID.

GitHub Actions successfully validated
and deployed the corrected website.

## 7. Functional Testing
The following features were tested:

- Dashboard loads successfully
- Service status table displays correctly
- Status counts are visible
- Incident form accepts user input
- Submit Incident button works
- Service status updates after submission
- Dashboard counts update correctly

Test example:

Service: Employee Portal
New Status: Degraded
Description: Employee Portal is responding slowly.

Expected and observed counts:
- Operational: 0
- Degraded: 2
- Outage: 1

## 8. Deployment Evidence
Screenshots collected:
- Run 1 successful workflow
- Run 2 failed validation
- Run 3 successful workflow
- Live dashboard
- Successful incident submission
- Deployment Evidence:
- Release v2 deployment: Workflow Run #13
- Validation: Passed
- Deployment: Passed
- Duration: 27 seconds
- Final website displays Release v2

## 9. Conclusion
The assignment demonstrates automated
validation, deployment failure prevention,
successful recovery, and functional testing.
