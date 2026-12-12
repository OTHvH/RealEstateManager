CREATE TABLE real_estate (
    id INT PRIMARY KEY,
    sup DOUBLE PRECISION,
    age INT,
    n_rooms DOUBLE PRECISION,
    y_cost DOUBLE PRECISION,
    year DOUBLE PRECISION
);

CREATE TABLE client (
    fiscal_code VARCHAR(50) PRIMARY KEY,
    name VARCHAR(50),
    surname VARCHAR(50),
    number VARCHAR(50)
);

CREATE TABLE preventive (
    fiscal_code VARCHAR(50) REFERENCES client(fiscal_code),
    data VARCHAR(50),
    real_estate_codes VARCHAR(16300),
    PRIMARY KEY (fiscal_code, data)
);
