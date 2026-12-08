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
        // ✅ Esta es la URL que se usará
        BASE_URL = "https://practice-automation.com/click-events/"
        CI = 'true'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies (includes Cucumber, Playwright, Allure)...'
                // ✅ npm ci instala TODO lo que esté en tu package.json de forma limpia y rápida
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
                echo 'Forcing .env file creation for dotenvx...'
                sh '''
                    # ✅ Usamos la variable de entorno BASE_URL, no una URL hardcoded
                    echo "BASE_URL=${BASE_URL}" > .env
                    
                    echo "=== CONTENT .ENV FILE ==="
                    cat .env
                    echo "========================="
                '''
            }
        }

        stage('Test Execution') {
            steps {
                echo "Running Cucumber tests against ${BASE_URL} on ${BROWSER}..."
                // ✅ Cucumber no usa --project. Le pasamos la variable de entorno para que tu framework la lea
                sh "BROWSER=${BROWSER} npx cucumber-js"
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution finished.'
            allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
        }
        success {
            echo '✅ All tests passed!'
        }
        failure {
            echo '❌ Some tests failed. Check the Allure Report or console output.'
        }
    }
}