package Devs.Lore.estate_CRUD.repositories;

import Devs.Lore.estate_CRUD.domains.RealEstate;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RealEstateRepository extends JpaRepository<RealEstate, Integer> {
    
}