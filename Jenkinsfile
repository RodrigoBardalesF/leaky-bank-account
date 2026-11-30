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
        BASE_URL = "https://www.wikipedia.org"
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
                echo 'Forcing .env file creation for dotenvx...'
                sh '''
                    # Eliminamos cualquier .env previo corrupto o vacío
                    rm -f .env
                    
                    # Creamos el .env con la variable exacta
                    echo "BASE_URL=https://www.wikipedia.org" > .env
                    
                    # Verificamos en el log de Jenkins que el archivo tenga contenido
                    echo "=== CONTENIDO DEL ARCHIVO .ENV ==="
                    cat .env
                    echo "=================================="
                '''
            }
        }

        stage('Test Execution') {
            steps {
                echo "Running tests against ${BASE_URL}..."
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
            echo '❌ Some tests failed.'
        }
    }
}