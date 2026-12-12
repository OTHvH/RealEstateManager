package Devs.Lore.estate_CRUD.domains;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class PreventiveId implements Serializable {

    @Column(name = "fiscal_code")
    String fiscalCode;

    @Column(name = "data")
    String date;



    public PreventiveId() {
    }

    public PreventiveId(String fiscalCode, String date) {
        this.fiscalCode = fiscalCode;
        this.date = date;
    }

    public String getFiscalCode() {
        return this.fiscalCode;
    }

    public void setFiscalCode(String fiscalCode) {
        this.fiscalCode = fiscalCode;
    }

    public String getDate() {
        return this.date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public PreventiveId fiscalCode(String fiscalCode) {
        setFiscalCode(fiscalCode);
        return this;
    }

    public PreventiveId date(String date) {
        setDate(date);
        return this;
    }

    @Override
    public boolean equals(Object o) {
        if (o == this)
            return true;
        if (!(o instanceof PreventiveId)) {
            return false;
        }
        PreventiveId preventiveId = (PreventiveId) o;
        return Objects.equals(fiscalCode, preventiveId.fiscalCode) && Objects.equals(date, preventiveId.date);
    }

    @Override
    public int hashCode() {
        return Objects.hash(fiscalCode, date);
    }

    @Override
    public String toString() {
        return "{" +
            " fiscalCode='" + getFiscalCode() + "'" +
            ", date='" + getDate() + "'" +
            "}";
    }

}