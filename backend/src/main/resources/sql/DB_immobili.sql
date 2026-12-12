drop database  IF EXISTS DB_estate;
CREATE DATABASE IF NOT EXISTS DB_estate;
USE DB_estate;


CREATE TABLE Real_Estate
(
    id INT PRIMARY KEY,
    Sup DOUBLE,
    age INT,
    n_rooms DOUBLE,
    y_cost DOUBLE,
    year double
);

CREATE TABLE Client
(
    fiscal_code VARCHAR(50) PRIMARY KEY,
    name VARCHAR(50),
    surname VARCHAR(50),
    number VARCHAR(50)
);

CREATE TABLE Preventive
(
    fiscal_code VARCHAR(50),
    Real_Estate_codes VARCHAR(16300),
    data VARCHAR(50),
    PRIMARY KEY (fiscal_code, data),
    FOREIGN KEY (fiscal_code) REFERENCES Client(fiscal_code)
);


