package Devs.Lore.estate_CRUD.repositories;

import Devs.Lore.estate_CRUD.domains.Preventive;
import Devs.Lore.estate_CRUD.domains.PreventiveId;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PreventiveRepository extends JpaRepository<Preventive, PreventiveId> {

   // Optional<Preventive> findByFiscalCodeAndDate(String fiscalCode, String date);

}