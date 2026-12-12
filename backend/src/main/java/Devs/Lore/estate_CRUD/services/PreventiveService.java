package Devs.Lore.estate_CRUD.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import Devs.Lore.estate_CRUD.domains.Preventive;
import Devs.Lore.estate_CRUD.domains.PreventiveId;
import Devs.Lore.estate_CRUD.repositories.PreventiveRepository;

@Service
@Transactional
public class PreventiveService 
{
    @Autowired
    PreventiveRepository preventiveRepository;

    public PreventiveService()
    {
        
    }

    public Optional<Preventive> save(Preventive entity)
    {
        Preventive preventive=preventiveRepository.save(entity);
        Optional<Preventive> opt=Optional.ofNullable(preventive);
        return opt;
    }
    
    public Optional<Preventive> update(Preventive entity)
    {
        Preventive preventive=preventiveRepository.save(entity);
        Optional<Preventive> opt=Optional.ofNullable(preventive);
        return opt;
    }

    public Optional<Preventive> findById(PreventiveId id) {
        return preventiveRepository.findById(id);
    }

    public List<Preventive> getAll()
    {
        return preventiveRepository.findAll();
    }
    
    public Optional<Preventive> delete(PreventiveId id) 
    {
        Optional<Preventive> opt = preventiveRepository.findById(id);
        if (opt.isPresent()) 
        {
            preventiveRepository.delete(opt.get());
        }
        return opt;
    }
}