pipeline {
    agent any

    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Browser to run tests'
        )
    }

    environment {
        PATH = "/usr/local/bin:${env.PATH}"
        CONTAINER_NAME = 'the-internet'
        DOCKER_IMAGE = 'gprestes/the-internet'
        APP_PORT = '5015'
        BASE_URL = "http://localhost:${APP_PORT}"
        CI = 'true'
    }

    stages {
        
        stage('Cleanup') {
            steps {
                echo 'Cleaning up existing containers...'
                sh '''
                    docker stop ${CONTAINER_NAME} 2>/dev/null || true
                    docker rm ${CONTAINER_NAME} 2>/dev/null || true
                '''
            }
        }

        stage('Deployment') {
            steps {
                echo 'Pulling and deploying the-internet...'
                sh '''
                    docker pull ${DOCKER_IMAGE}
                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        -p ${APP_PORT}:5000 \
                        ${DOCKER_IMAGE}
                '''
            }
        }

        stage('Health Verification') {
            steps {
                echo 'Verifying application is healthy...'
                sh '''
                    for i in $(seq 1 30); do
                        STATUS=$(curl -s -o /dev/null -w "%{http_code}" ${BASE_URL} || true)
                        if [ "$STATUS" = "200" ]; then
                            echo "✅ Application is healthy (HTTP $STATUS)"
                            exit 0
                        fi
                        echo "⏳ Waiting... (attempt $i/30, HTTP $STATUS)"
                        sleep 2
                    done
                    echo "❌ Application failed to become healthy"
                    exit 1
                '''
            }
        }

        stage('Create .env file') {
         steps {
             sh '''
                 echo "BASE_URL=http://localhost:${APP_PORT}" > .env
                 echo "OTRA_VARIABLE=valor" >> .env
             '''
         }
     }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                sh "npx playwright install ${BROWSER}"
            }
        }

        stage('Test Execution') {
            steps {
                echo 'Running tests against local container...'
                sh "npx playwright test --project=${BROWSER}"
            }
        }
    }

    post {
        always {
            echo 'Cleaning up Docker container...'
            sh '''
                docker stop ${CONTAINER_NAME} 2>/dev/null || true
                docker rm ${CONTAINER_NAME} 2>/dev/null || true
            '''
            echo 'Cleanup completed'
        }
        success {
            echo '✅ Tests passed'
        }
        failure {
            echo '❌ Tests failed'
        }
    }
}