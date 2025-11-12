package Devs.Lore.estate_CRUD.domains;

import java.util.Objects;

import org.hibernate.annotations.IdGeneratorType;

import jakarta.persistence.*;

@Entity(name = "Client") 
@Table(name = "Client")


public class Client 
{
    
    @Id
    @Column(name = "fiscal_code")
    String fiscalCode;

    @Column(name = "name")
    String name;

    @Column(name = "surname")
    String surname;

    @Column(name = "number")
    String number;



    public Client() {
    }

    public Client(String fiscalCode, String name, String surname, String number) {
        this.fiscalCode = fiscalCode;
        this.name = name;
        this.surname = surname;
        this.number = number;
    }

    public String getFiscalCode() {
        return this.fiscalCode;
    }

    public void setFiscalCode(String fiscalCode) {
        this.fiscalCode = fiscalCode;
    }

    public String getName() {
        return this.name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSurname() {
        return this.surname;
    }

    public void setSurname(String surname) {
        this.surname = surname;
    }

    public String getNumber() {
        return this.number;
    }

    public void setNumber(String number) {
        this.number = number;
    }

    public Client fiscalCode(String fiscalCode) {
        setFiscalCode(fiscalCode);
        return this;
    }

    public Client name(String name) {
        setName(name);
        return this;
    }

    public Client surname(String surname) {
        setSurname(surname);
        return this;
    }

    public Client number(String number) {
        setNumber(number);
        return this;
    }


    @Override
    public int hashCode() {
        return Objects.hash(fiscalCode, name, surname, number);
    }

    @Override
    public String toString() {
        return "{" +
            " fiscalCode='" + getFiscalCode() + "'" +
            ", name='" + getName() + "'" +
            ", surname='" + getSurname() + "'" +
            ", number='" + getNumber() + "'" +
            "}";
    }
    
    
}
