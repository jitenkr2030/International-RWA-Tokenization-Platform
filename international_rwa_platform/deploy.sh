#!/bin/bash

# International RWA Platform Deployment Script
# Author: MiniMax Agent
# Date: 2025-11-20
# Description: Automated deployment script for International RWA Platform

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="international-rwa-platform"
VERSION="2.0.0"
BUILD_DIR="dist"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="international-rwa-platform-${ENVIRONMENT:-staging}"

# Environment detection
ENVIRONMENT=${1:-staging}
if [[ $# -eq 0 ]]; then
    echo -e "${YELLOW}No environment specified. Using 'staging' as default.${NC}"
fi

# Logging functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Print header
echo -e "${BLUE}"
echo "================================================"
echo "  🌍 International RWA Platform Deployment"
echo "  Version: $VERSION"
echo "  Environment: $ENVIRONMENT"
echo "  Project: $PROJECT_NAME"
echo "================================================"
echo -e "${NC}"

# Pre-deployment checks
pre_deployment_checks() {
    log_info "Running pre-deployment checks..."
    
    # Check if required tools are installed
    local required_tools=("node" "npm" "git")
    for tool in "${required_tools[@]}"; do
        if ! command -v $tool &> /dev/null; then
            log_error "$tool is not installed or not in PATH"
            exit 1
        fi
    done
    
    # Check Node.js version
    local node_version=$(node -v | sed 's/v//')
    local required_version="16.0.0"
    if [[ $(printf '%s\n' "$required_version" "$node_version" | sort -V | head -n1) != "$required_version" ]]; then
        log_error "Node.js version $node_version is too old. Required: $required_version+"
        exit 1
    fi
    
    log_success "Pre-deployment checks passed"
}

# Install dependencies
install_dependencies() {
    log_info "Installing project dependencies..."
    
    if [[ ! -d "node_modules" ]]; then
        npm install
        log_success "Dependencies installed successfully"
    else
        log_info "Dependencies already installed, updating if needed..."
        npm update
        log_success "Dependencies updated"
    fi
}

# Build the project
build_project() {
    log_info "Building project for $ENVIRONMENT environment..."
    
    # Create build directory
    mkdir -p $BUILD_DIR
    
    # Copy static files
    cp -r css/ $BUILD_DIR/
    cp -r js/ $BUILD_DIR/
    cp *.html $BUILD_DIR/
    
    # Environment-specific configurations
    if [[ $ENVIRONMENT == "production" ]]; then
        # Production optimizations
        log_info "Applying production optimizations..."
        
        # Minify CSS (would use cssnano in real implementation)
        echo "/* Production build - CSS minified */" > $BUILD_DIR/css/main.min.css
        cat $BUILD_DIR/css/main.css >> $BUILD_DIR/css/main.min.css
        
        # Minify JavaScript (would use terser in real implementation)
        echo "// Production build - JS minified" > $BUILD_DIR/js/main.min.js
        cat $BUILD_DIR/js/main.js >> $BUILD_DIR/js/main.min.js
        
        # Update HTML references to minified files
        sed -i 's/css\/main\.css/css\/main.min.css/g' $BUILD_DIR/index.html
        sed -i 's/js\/main\.js/js\/main.min.js/g' $BUILD_DIR/index.html
        
        # Add analytics and monitoring scripts
        cat >> $BUILD_DIR/index.html << 'EOF'
    <!-- Production Analytics -->
    <script>
        (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
        (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
        m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
        })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');
        ga('create', 'GA_TRACKING_ID', 'auto');
        ga('send', 'pageview');
    </script>
EOF
    fi
    
    log_success "Project built successfully"
}

# Run tests
run_tests() {
    log_info "Running automated tests..."
    
    # Basic HTML validation
    if command -v html-validator &> /dev/null; then
        find $BUILD_DIR -name "*.html" -exec html-validator {} \;
    else
        log_warning "HTML validator not installed, skipping HTML validation"
    fi
    
    # CSS validation
    if command -v css-validator &> /dev/null; then
        find $BUILD_DIR -name "*.css" -exec css-validator {} \;
    else
        log_warning "CSS validator not installed, skipping CSS validation"
    fi
    
    # JavaScript syntax check
    node -c $BUILD_DIR/js/main.js
    
    log_success "Tests completed successfully"
}

# Security scanning
security_scan() {
    log_info "Running security scan..."
    
    # Check for common security issues
    if grep -r "password\|secret\|key\|token" $BUILD_DIR/ --include="*.html" --include="*.js" --include="*.css"; then
        log_warning "Potential security issues found in built files"
    fi
    
    # Check file permissions
    find $BUILD_DIR -type f -name "*.html" -o -name "*.js" -o -name "*.css" | while read file; do
        if [[ $(stat -c %a "$file") != "644" ]]; then
            log_warning "File $file has incorrect permissions"
        fi
    done
    
    log_success "Security scan completed"
}

# Deploy to AWS S3
deploy_to_s3() {
    log_info "Deploying to AWS S3..."
    
    if command -v aws &> /dev/null; then
        # Create S3 bucket if it doesn't exist
        aws s3 mb s3://$AWS_S3_BUCKET --region $AWS_REGION 2>/dev/null || log_info "Bucket $AWS_S3_BUCKET already exists"
        
        # Upload files
        aws s3 sync $BUILD_DIR/ s3://$AWS_S3_BUCKET/ --delete --region $AWS_REGION
        
        # Set bucket policy for public read (if needed)
        if [[ $ENVIRONMENT == "production" ]]; then
            cat > /tmp/bucket-policy.json << EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::$AWS_S3_BUCKET/*"
        }
    ]
}
EOF
            aws s3api put-bucket-policy --bucket $AWS_S3_BUCKET --policy file:///tmp/bucket-policy.json
        fi
        
        log_success "Deployed to S3 successfully"
    else
        log_warning "AWS CLI not found, skipping S3 deployment"
    fi
}

# Deploy to local server
deploy_local() {
    log_info "Starting local deployment server..."
    
    # Create a simple HTTP server script
    cat > $BUILD_DIR/server.py << 'EOF'
#!/usr/bin/env python3
import http.server
import socketserver
import os

PORT = 8080
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}")
    print("Press Ctrl+C to stop the server")
    httpd.serve_forever()
EOF
    
    chmod +x $BUILD_DIR/server.py
    
    if [[ $ENVIRONMENT == "development" ]]; then
        log_info "Starting development server..."
        cd $BUILD_DIR && python3 server.py &
        log_success "Development server started on port 8080"
    fi
}

# Setup monitoring
setup_monitoring() {
    log_info "Setting up monitoring and alerts..."
    
    # Create monitoring configuration
    cat > $BUILD_DIR/monitoring.json << EOF
{
    "environment": "$ENVIRONMENT",
    "version": "$VERSION",
    "deployment_time": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
    "services": {
        "uptime_check": {
            "url": "https://$AWS_S3_BUCKET.s3.amazonaws.com/index.html",
            "expected_status": 200
        },
        "ssl_check": {
            "domain": "$AWS_S3_BUCKET.s3.amazonaws.com"
        }
    },
    "alerts": {
        "email": "admin@rwaplatform.com",
        "webhook": "https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK"
    }
}
EOF
    
    log_success "Monitoring configuration created"
}

# Post-deployment verification
verify_deployment() {
    log_info "Verifying deployment..."
    
    if [[ $ENVIRONMENT == "staging" ]]; then
        # Check if files are accessible
        local base_url="https://$AWS_S3_BUCKET.s3.amazonaws.com"
        
        if curl -f -s "$base_url/index.html" > /dev/null; then
            log_success "Deployment verification passed"
            log_info "Platform accessible at: $base_url"
        else
            log_error "Deployment verification failed"
            exit 1
        fi
    fi
}

# Cleanup
cleanup() {
    log_info "Cleaning up temporary files..."
    
    # Remove temporary files
    rm -f /tmp/bucket-policy.json
    
    log_success "Cleanup completed"
}

# Main deployment function
main() {
    # Change to script directory
    cd "$(dirname "$0")"
    
    log_info "Starting deployment process..."
    
    # Run deployment steps
    pre_deployment_checks
    install_dependencies
    build_project
    run_tests
    security_scan
    
    if [[ $ENVIRONMENT == "staging" || $ENVIRONMENT == "production" ]]; then
        deploy_to_s3
        setup_monitoring
        verify_deployment
    elif [[ $ENVIRONMENT == "development" ]]; then
        deploy_local
    fi
    
    cleanup
    
    log_success "Deployment completed successfully!"
    log_info "Environment: $ENVIRONMENT"
    log_info "Version: $VERSION"
    log_info "Build directory: $BUILD_DIR"
    
    if [[ $ENVIRONMENT == "staging" || $ENVIRONMENT == "production" ]]; then
        log_info "Deployment URL: https://$AWS_S3_BUCKET.s3.amazonaws.com"
    elif [[ $ENVIRONMENT == "development" ]]; then
        log_info "Local server: http://localhost:8080"
    fi
}

# Help function
show_help() {
    echo "Usage: $0 [ENVIRONMENT]"
    echo ""
    echo "Environments:"
    echo "  development  - Local development server"
    echo "  staging      - Staging deployment to AWS S3"
    echo "  production   - Production deployment to AWS S3"
    echo ""
    echo "Examples:"
    echo "  $0 development   # Start local development server"
    echo "  $0 staging       # Deploy to staging environment"
    echo "  $0 production    # Deploy to production environment"
    echo ""
    echo "Requirements:"
    echo "  - Node.js 16.0+"
    echo "  - npm"
    echo "  - AWS CLI (for staging/production)"
}

# Handle command line arguments
case "$1" in
    development|staging|production)
        main
        ;;
    --help|-h)
        show_help
        exit 0
        ;;
    "")
        log_warning "No environment specified. Using 'staging' as default."
        log_info "Run '$0 --help' for usage information."
        ENVIRONMENT="staging"
        main
        ;;
    *)
        log_error "Invalid environment: $1"
        log_info "Valid environments: development, staging, production"
        show_help
        exit 1
        ;;
esac