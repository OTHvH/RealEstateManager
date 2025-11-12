package Devs.Lore.estate_CRUD.repositories;

import Devs.Lore.estate_CRUD.domains.Client;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientRepository extends JpaRepository<Client, String> {
    Optional<Client> findByFiscalCode(String fiscalCode);
}
