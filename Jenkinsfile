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
        BASE_URL = "https://en.wikipedia.org"
        CI = 'true'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies...'
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                echo "Installing Playwright browser: ${BROWSER}"
                sh "npx playwright install ${BROWSER}"
            }
        }

        stage('Force .env Configuration') {
            steps {
                echo 'Forcing .env to point to Wikipedia...'
                sh '''
                    echo "BASE_URL=https://en.wikipedia.org" > .env
                    echo "=== El archivo .env ahora contiene: ==="
                    cat .env
                    echo "======================================="
                '''
            }
        }

        stage('Test Execution') {
            steps {
                echo "Running tests against Wikipedia..."
                sh "npx playwright test --project=${BROWSER}"
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution finished.'
        }
        success {
            echo '✅ All tests passed!'
        }
        failure {
            echo '❌ Some tests failed'
        }
    }
}