package Devs.Lore.estate_CRUD.services;

import java.util.List;
import java.util.Optional;

import Devs.Lore.estate_CRUD.domains.RealEstate;
import Devs.Lore.estate_CRUD.repositories.RealEstateRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class RealEstateService 
{
    @Autowired
    RealEstateRepository realEstateRepository;
    public RealEstateService()
    {
        
    }

    public Optional<RealEstate> save(RealEstate entity)
    {
        RealEstate realEstate=realEstateRepository.save(entity);
        Optional<RealEstate> opt=Optional.ofNullable(realEstate);
        return opt;
    }
    
    public Optional<RealEstate> update(RealEstate entity)
    {
        RealEstate realEstate=realEstateRepository.save(entity);
        Optional<RealEstate> opt=Optional.ofNullable(realEstate);
        return opt;
    }
    public List<RealEstate> getAll()
    {
        return realEstateRepository.findAll();
    }
    public Optional<RealEstate> findById(int id)
    {
        return realEstateRepository.findById(id);
    }
    public Optional<RealEstate>delete(int id)
    {
        Optional<RealEstate> opt=realEstateRepository.findById(id);
        if (opt.isPresent())
        {
            realEstateRepository.deleteById(id);
        }
        return opt;
    }
}
