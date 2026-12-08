#!/usr/bin/env sh
set -eu
mvn clean package
exec mvn exec:java -Dexec.mainClass=ru.etu.insurance.Main
