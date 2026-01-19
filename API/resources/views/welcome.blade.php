<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Jobs API - Powerful RESTful API Platform</title>
    <!-- Bootstrap 5.3 CDN -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <!-- Highlight.js -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/vs2015.min.css">
    <style>
        body { font-family: 'Segoe UI', sans-serif; }
        .hero {
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://codekali.co.ke/images/nairobi5-large.jpg') no-repeat center center/cover;
            color: white;
            min-height: 100vh;
            display: flex;
            align-items: center;
               /* Add top margin/padding to push content below fixed navbar */
            padding-top: 120px;     /* Desktop: enough space for navbar + breathing room */
        }
  
        /* Pricing card styles */
        .pricing-card {
            transition: transform 0.3s, box-shadow 0.3s;
            border: none;
            border-radius: 1rem;
            overflow: hidden;
        }
        .pricing-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .pricing-header {
            padding: 2rem;
            background: #0d6efd;
            color: white;
        }
        .pricing-header.popular {
            background: #212529;
        }
        .pricing-body {
            padding: 2rem;
        }
        .price {
            font-size: 3.5rem;
            font-weight: bold;
        }
        .price-sup {
            font-size: 1.5rem;
            vertical-align: super;
        }
        
        .feature-icon {
            font-size: 3rem;
            color: #0d6efd;
        }
        .code-container {
            background: #1e1e1e;
            border-radius: 0.5rem;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        .code-header {
            background: #2d2d2d;
            padding: 0.75rem 1rem;
            border-bottom: 1px solid #404040;
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: #cccccc;
            font-size: 0.9rem;
        }
        .code-header .language-label {
            font-family: 'Courier New', monospace;
        }
        pre {
            margin: 0 !important;
            background: none !important;
            border: none !important;
            padding: 1.5rem !important;
        }
        code.hljs {
            background: none !important;
        }
        footer a { color: #6c757d; text-decoration: none; }
        footer a:hover { color: #0d6efd; }
        
        
        /* Mobile adjustment: reduce top padding on smaller screens */
        @media (max-width: 767.98px) {
            .hero {
                padding-top: 100px; /* Mobile: slightly less to avoid too much empty space */
                min-height: calc(100vh - 56px); /* Optional: adjust height if needed */
            }
        }
    </style>
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div class="container">
            <a class="navbar-brand fw-bold" href="#">Jobs API</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="#features">Features</a></li>
                    <li class="nav-item"><a class="nav-link" href="#docs">Docs</a></li>
                    <li class="nav-item"><a class="nav-link" href="#pricing">Pricing</a></li>
                    <li class="nav-item"><a class="nav-link btn btn-primary text-white px-4 ms-3" href="#signup">Get Started</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container text-center">
            <h1 class="display-3 fw-bold mb-4">Build Faster with Jobs API</h1>
            <p class="lead mb-5">A modern, scalable RESTful API platform with real-time endpoints, authentication, and seamless integration.</p>
            <div class="d-flex justify-content-center gap-3 mb-3 flex-wrap">
                <a href="#signup" class="btn btn-primary btn-lg px-5 py-3">Get API Key</a>
                <a href="#docs" class="btn btn-outline-light btn-lg px-5 py-3">View Documentation</a>
            </div>
            <div class="mb-3">
                <small>Trusted by 10,000+ developers worldwide</small>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-5 bg-light">
        <div class="container py-5">
            <div class="text-center mb-5">
                <h2 class="display-5 fw-bold">Powerful Features</h2>
                <p class="lead">Everything you need to build robust applications</p>
            </div>
            <div class="row">
                <div class="col-md-4 text-center">
                    <i class="bi bi-lightning-charge feature-icon mb-4"></i>
                    <h4>Blazing Fast</h4>
                    <p>Optimized endpoints with low latency and high throughput for real-time applications.</p>
                </div>
                <div class="col-md-4 text-center">
                    <i class="bi bi-shield-lock feature-icon mb-4"></i>
                    <h4>Secure by Default</h4>
                    <p>JWT authentication, rate limiting, and CORS support out of the box.</p>
                </div>
                <div class="col-md-4 text-center">
                    <i class="bi bi-graph-up-arrow feature-icon mb-4"></i>
                    <h4>Scalable</h4>
                    <p>Auto-scaling infrastructure handles millions of requests effortlessly.</p>
                </div>
                <div class="col-md-4 text-center">
                    <i class="bi bi-code-slash feature-icon mb-4"></i>
                    <h4>Easy Integration</h4>
                    <p>SDKs for JavaScript, Python, Go, and more. Simple RESTful design.</p>
                </div>
                <div class="col-md-4 text-center">
                    <i class="bi bi-bar-chart-line feature-icon mb-4"></i>
                    <h4>Analytics Dashboard</h4>
                    <p>Monitor usage, errors, and performance with built-in analytics.</p>
                </div>
                <div class="col-md-4 text-center">
                    <i class="bi bi-headset feature-icon mb-4"></i>
                    <h4>24/7 Support</h4>
                    <p>Premium support and detailed documentation for all plans.</p>
                </div>
            </div>
        </div>
    </section>

     <section id="docs" class="py-5 bg-dark text-white">
        <div class="container py-5">
            <div class="text-center mb-5">
                <h2 class="display-5 fw-bold">Quick Start</h2>
                <p class="lead">Get up and running in minutes – choose your preferred language</p>
            </div>

            <div class="row">
                <div class="col-lg-7 mx-auto">
                    <div class="code-container">
                        <div class="code-header">
                            <span class="language-label" id="current-lang">PHP (Laravel Http)</span>
                            <select class="form-select form-select-sm w-auto bg-secondary text-white border-0" id="language-select">
                                <option value="bash">cURL</option>
                                <option value="php-laravel" selected>PHP (Laravel Http)</option>
                                <option value="php-curl">PHP (cURL)</option>
                            </select>
                        </div>
                        <pre><code class="hljs php" id="code-block">use Illuminate\Support\Facades\Http;

$response = Http::withHeaders([
    'Authorization' => 'Bearer YOUR_API_KEY',
    'Accept' => 'application/json',
])->get('https://api.projectmanager.com/v1/users');

return $response->json();</code></pre>
                    </div>

                    <div class="mt-4">
                        <h4 class="text-center text-light opacity-75">Example Response</h4>
                        <div class="code-container mt-3">
                            <div class="code-header">
                                <span class="language-label">JSON</span>
                            </div>
                            <pre><code class="hljs json">{
  "data": [
    {
      "id": 1,
      "name": "Peter Kamau",
      "email": "peter@codekali.com"
    },
    {
      "id": 2,
      "name": "Fiona Njeri",
      "email": "fiona@codekali.com"
    }
  ],
  "meta": {
    "total": 2,
    "page": 1
  }
}</code></pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Pricing Section -->
    <section id="pricing" class="py-5 bg-white">
        <div class="container py-5">
            <div class="text-center mb-5">
                <h2 class="display-5 fw-bold">Simple, Transparent Pricing</h2>
                <p class="lead">Choose the perfect plan for your needs. Always flexible to scale.</p>
            </div>
            <div class="row justify-content-center">
                <!-- Free Plan -->
                <div class="col-md-4">
                    <div class="card pricing-card h-100">
                        <div class="pricing-header text-center">
                            <h4 class="my-0 fw-bold">Free</h4>
                        </div>
                        <div class="pricing-body text-center">
                            <p class="price">$0<span class="text-muted fs-5">/month</span></p>
                            <ul class="list-unstyled mt-4 mb-5">
                                <li class="mb-3"><strong>10,000</strong> requests/month</li>
                                <li class="mb-3">Basic rate limiting</li>
                                <li class="mb-3">Community support</li>
                                <li class="mb-3">Standard endpoints</li>
                                <li class="mb-3 text-muted"><del>Analytics dashboard</del></li>
                            </ul>
                            <a href="#signup" class="btn btn-outline-primary btn-lg w-100">Get Started</a>
                        </div>
                    </div>
                </div>

                <!-- Pro Plan (Popular) -->
                <div class="col-md-4">
                    <div class="card pricing-card h-100 position-relative">
                        <div class="position-absolute top-0 start-50 translate-middle-x">
                            <span class="badge bg-primary px-3 py-2 rounded-pill">Most Popular</span>
                        </div>
                        <div class="pricing-header popular text-center">
                            <h4 class="my-0 fw-bold">Pro</h4>
                        </div>
                        <div class="pricing-body text-center">
                            <p class="price">$29<span class="text-muted fs-5">/month</span></p>
                            <ul class="list-unstyled mt-4 mb-5">
                                <li class="mb-3"><strong>500,000</strong> requests/month</li>
                                <li class="mb-3">Higher rate limits</li>
                                <li class="mb-3">Priority email support</li>
                                <li class="mb-3">Analytics dashboard</li>
                                <li class="mb-3">Webhook support</li>
                            </ul>
                            <a href="#signup" class="btn btn-primary btn-lg w-100">Get Started</a>
                        </div>
                    </div>
                </div>

                <!-- Enterprise Plan -->
                <div class="col-md-4">
                    <div class="card pricing-card h-100">
                        <div class="pricing-header text-center">
                            <h4 class="my-0 fw-bold">Enterprise</h4>
                        </div>
                        <div class="pricing-body text-center">
                            <p class="price">Custom</p>
                            <p class="text-muted mb-4">Contact us for pricing</p>
                            <ul class="list-unstyled mt-4 mb-5">
                                <li class="mb-3"><strong>Unlimited</strong> requests</li>
                                <li class="mb-3">Custom rate limits</li>
                                <li class="mb-3">Dedicated support</li>
                                <li class="mb-3">Advanced analytics</li>
                                <li class="mb-3">SLA & uptime guarantee</li>
                                <li class="mb-3">On-premise option</li>
                            </ul>
                            <a href="#signup" class="btn btn-outline-primary btn-lg w-100">Contact Sales</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section id="signup" class="py-5 bg-primary text-white">
        <div class="container text-center py-5">
            <h2 class="display-5 fw-bold mb-4">Start Building Today</h2>
            <p class="lead mb-5">Free tier available – No credit card required</p>
            <a href="#" class="btn btn-light btn-lg px-5 py-3">Sign Up for Free</a>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-dark text-secondary py-5">
        <div class="container">
            <div class="row">
                <div class="col-md-4 mb-4">
                    <h5 class="text-white">Jobs API</h5>
                    <p>The next-generation API platform for modern developers.</p>
                </div>
                <div class="col-md-2 mb-4">
                    <h6 class="text-white">Product</h6>
                    <ul class="list-unstyled">
                        <li><a href="#">Features</a></li>
                        <li><a href="#">Pricing</a></li>
                        <li><a href="#">Docs</a></li>
                        <li><a href="{{url('log-viewer')}}">Log</a></li>
                        <li><a href="{{url('realtime-logs')}}">Realtime Logs</a></li>
                    </ul>
                </div>
                <div class="col-md-2 mb-4">
                    <h6 class="text-white">Company</h6>
                    <ul class="list-unstyled">
                        <li><a href="#">About</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Careers</a></li>
                    </ul>
                </div>
                <div class="col-md-4 mb-4 text-md-end">
                    <h6 class="text-white">Follow Us</h6>
                    <a href="#" class="me-3"><i class="bi bi-twitter fs-4"></i></a>
                    <a href="#" class="me-3"><i class="bi bi-github fs-4"></i></a>
                    <a href="#" class="me-3"><i class="bi bi-linkedin fs-4"></i></a>
                </div>
            </div>
            <hr class="my-4">
            <div class="text-center">
                <small>© {{date('Y')}} Jobs API. All rights reserved.</small>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/bash.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/php.min.js"></script>
    <script>
        // Static code examples - using string concatenation to avoid any backtick issues
        const examples = {
            bash: "curl -X GET \"https://api.projectmanager.com/v1/users\" \\\n" +
                  "  -H \"Authorization: Bearer YOUR_API_KEY\" \\\n" +
                  "  -H \"Content-Type: application/json\"",

            "php-laravel": "use Illuminate\\Support\\Facades\\Http;\n\n" +
                           "$response = Http::withHeaders([\n" +
                           "    'Authorization' => 'Bearer YOUR_API_KEY',\n" +
                           "    'Accept' => 'application/json',\n" +
                           "])->get('https://api.projectmanager.com/v1/users');\n\n" +
                           "return $response->json();",

            "php-curl": "<?php\n\n" +
                        "$ch = curl_init('https://api.projectmanager.com/v1/users');\n\n" +
                        "curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\n" +
                        "curl_setopt($ch, CURLOPT_HTTPHEADER, [\n" +
                        "    'Authorization: Bearer YOUR_API_KEY',\n" +
                        "    'Content-Type: application/json'\n" +
                        "]);\n\n" +
                        "$response = curl_exec($ch);\n" +
                        "curl_close($ch);\n\n" +
                        "echo $response;"
        };

        const langNames = {
            bash: 'cURL',
            "php-laravel": 'PHP (Laravel Http)',
            "php-curl": 'PHP (cURL)'
        };

        const hljsClasses = {
            bash: 'bash',
            "php-laravel": 'php',
            "php-curl": 'php'
        };

        const codeBlock = document.getElementById('code-block');
        const currentLangLabel = document.getElementById('current-lang');
        const select = document.getElementById('language-select');

        function updateCode(key) {
            const code = examples[key];
            codeBlock.textContent = code;
            codeBlock.className = 'hljs ' + hljsClasses[key];
            currentLangLabel.textContent = langNames[key];
            hljs.highlightElement(codeBlock);
        }

        select.addEventListener('change', () => {
            updateCode(select.value);
        });

        // Initial load – show Laravel example by default
        updateCode('php-laravel');

        // Highlight the static JSON block
        hljs.highlightAll();
    </script>
</body>
</html>