#!/bin/bash
cd "$(dirname "$0")"
exec php -S 0.0.0.0:8000 backend/server.php
