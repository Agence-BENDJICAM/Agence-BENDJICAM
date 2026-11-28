# Use the official PHP 8.4 image with Apache.
FROM php:8.4-apache

# Copy only the website files into Apache's public directory.
COPY site/ /var/www/html/

# Document Apache's HTTP port.
EXPOSE 80
