package Devs.Lore.estate_CRUD.domains;

import java.util.Objects;

import jakarta.persistence.*;

@Entity(name = "Real_Estate") 
@Table(name = "Real_Estate")

public class RealEstate 
{
    @Id
    @Column(name = "id")
    int id;

    @Column(name = "Sup")
    double Sup;

    @Column(name = "age")
    int age;

    @Column(name = "n_rooms")
    double n_rooms;

    @Column(name = "y_cost")
    double y_cost;

    @Column(name = "year")
    double year;




    public RealEstate() {
    }

    public RealEstate(int id, double Sup, int age, double n_rooms, double y_cost, double year) {
        this.id = id;
        this.Sup = Sup;
        this.age = age;
        this.n_rooms = n_rooms;
        this.y_cost = y_cost;
        this.year = year;
    }

    public int getId() {
        return this.id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public double getSup() {
        return this.Sup;
    }

    public void setSup(double Sup) {
        this.Sup = Sup;
    }

    public int getAge() {
        return this.age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public double getN_rooms() {
        return this.n_rooms;
    }

    public void setN_rooms(double n_rooms) {
        this.n_rooms = n_rooms;
    }

    public double getY_cost() {
        return this.y_cost;
    }

    public void setY_cost(double y_cost) {
        this.y_cost = y_cost;
    }

    public double getYear() {
        return this.year;
    }

    public void setYear(double year) {
        this.year = year;
    }

    public RealEstate id(int id) {
        setId(id);
        return this;
    }

    public RealEstate Sup(double Sup) {
        setSup(Sup);
        return this;
    }

    public RealEstate age(int age) {
        setAge(age);
        return this;
    }

    public RealEstate n_rooms(double n_rooms) {
        setN_rooms(n_rooms);
        return this;
    }

    public RealEstate y_cost(double y_cost) {
        setY_cost(y_cost);
        return this;
    }

    public RealEstate year(double year) {
        setYear(year);
        return this;
    }

    @Override
    public boolean equals(Object o) {
        if (o == this)
            return true;
        if (!(o instanceof RealEstate)) {
            return false;
        }
        RealEstate realEstate = (RealEstate) o;
        return id == realEstate.id && Sup == realEstate.Sup && age == realEstate.age && n_rooms == realEstate.n_rooms && y_cost == realEstate.y_cost && year == realEstate.year;
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, Sup, age, n_rooms, y_cost, year);
    }

    @Override
    public String toString() {
        return "{" +
            " id='" + getId() + "'" +
            ", Sup='" + getSup() + "'" +
            ", age='" + getAge() + "'" +
            ", n_rooms='" + getN_rooms() + "'" +
            ", y_cost='" + getY_cost() + "'" +
            ", year='" + getYear() + "'" +
            "}";
    }
   

    

}
