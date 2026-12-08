# Запуск проекта

## Требования
- JDK 17+
- Maven 3.8+
- PostgreSQL

## Сборка
В корне проекта выполните:

```bash
mvn clean package
```

## Запуск
Перед запуском задайте `INSURANCE_DB_URL`, `INSURANCE_DB_USER` и `INSURANCE_DB_PASSWORD`, затем выполните:

```bash
mvn exec:java -Dexec.mainClass=ru.etu.insurance.Main
```

## Демонстрационный сайт
Откройте `site/index.html` в браузере. Это отдельный демонстрационный интерфейс: он хранит тестовые записи локально в браузере и не подключён к PostgreSQL.
