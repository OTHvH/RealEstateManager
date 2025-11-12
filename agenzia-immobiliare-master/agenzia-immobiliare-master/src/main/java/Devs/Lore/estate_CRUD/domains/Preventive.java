package Devs.Lore.estate_CRUD.domains;

import java.util.Objects;

import jakarta.persistence.*;

@Entity(name = "Preventive") 
@Table(name = "Preventive")

public class Preventive 
{
    
    @EmbeddedId
    private PreventiveId id;

    @Column(name = "Real_Estate_codes")
    String Real_Estate_codes;
    

    public Preventive() {
    }

        public Preventive(PreventiveId id) {
        this.id = id;
     
    }

    public Preventive(PreventiveId id, String Real_Estate_codes) {
        this.id = id;
        this.Real_Estate_codes = Real_Estate_codes;
    }

    public PreventiveId getId() {
        return this.id;
    }

    public void setId(PreventiveId id) {
        this.id = id;
    }

    public String getReal_Estate_codes() {
        return this.Real_Estate_codes;
    }

    public void setReal_Estate_codes(String Real_Estate_codes) {
        this.Real_Estate_codes = Real_Estate_codes;
    }

    public Preventive id(PreventiveId id) {
        setId(id);
        return this;
    }

    public Preventive Real_Estate_codes(String Real_Estate_codes) {
        setReal_Estate_codes(Real_Estate_codes);
        return this;
    }

    @Override
    public boolean equals(Object o) {
        if (o == this)
            return true;
        if (!(o instanceof Preventive)) {
            return false;
        }
        Preventive preventive = (Preventive) o;
        return Objects.equals(id, preventive.id) && Objects.equals(Real_Estate_codes, preventive.Real_Estate_codes);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, Real_Estate_codes);
    }

    @Override
    public String toString() {
        return "{" +
            " id='" + getId().toString() + "'" +
            ", Real_Estate_codes='" + getReal_Estate_codes() + "'" +
            "}";
    }
}
