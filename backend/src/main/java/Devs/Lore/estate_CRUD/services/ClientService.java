package Devs.Lore.estate_CRUD.services;

import java.util.List;
import java.util.Optional;

import Devs.Lore.estate_CRUD.domains.Client;
import Devs.Lore.estate_CRUD.repositories.ClientRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ClientService 
{
    @Autowired
    ClientRepository clientRepository;
    public ClientService()
    {
        
    }

    public Optional<Client> save(Client entity)
    {
        Client client=clientRepository.save(entity);
        Optional<Client> opt=Optional.ofNullable(client);
        return opt;
    }
    
    public Optional<Client> update(Client entity)
    {
        Client client=clientRepository.save(entity);
        Optional<Client> opt=Optional.ofNullable(client);
        return opt;
    }
    public List<Client> getAll()
    {
        return clientRepository.findAll();
    }

    public Optional<Client> findByFiscalCode(String fiscalCode) 
    {
        return clientRepository.findByFiscalCode(fiscalCode);
    }

    public Optional<Client>delete(String fiscalCode)
    {
        Optional<Client> opt=clientRepository.findByFiscalCode(fiscalCode);
        if (opt.isPresent())
        {
            clientRepository.delete(opt.get());
        }
        return opt;
    }
}
