package Devs.Lore.estate_CRUD.controllers;

import java.util.List;

import Devs.Lore.estate_CRUD.domains.Client;
import Devs.Lore.estate_CRUD.repositories.ClientRepository;
import Devs.Lore.estate_CRUD.services.ClientService;

import org.hibernate.query.Page;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping(path = "/api/clients", produces = "application/json")
@CrossOrigin
(
  origins = "*", methods = 
  {
    RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE,
    RequestMethod.PUT 
  },
  maxAge = 3600
)

public class ClientController 
{
    
  @Autowired
  ClientRepository clientRepository;

  ClientService clientService;

  public ClientController(ClientService clientService) 
  {
    this.clientService = clientService;
  }

  @GetMapping("")
  public ResponseEntity<List<Client>> list() 
  {
    return new ResponseEntity<List<Client>>(clientRepository.findAll(),HttpStatus.OK);
  }

  @GetMapping("/{fiscalCode}")
  public ResponseEntity<Client> get (@PathVariable("fiscalCode") String fiscalCode) 
  {
    System.out.println(fiscalCode);
    if (clientService.findByFiscalCode(fiscalCode).isPresent())
      return new ResponseEntity<Client>(clientService.findByFiscalCode(fiscalCode).get(), HttpStatus.OK);
    else
      return new ResponseEntity<Client>(HttpStatus.NOT_FOUND);
  }

  @PostMapping("")
  public ResponseEntity<Client> add(@RequestBody Client entity) {
    if (clientService.save(entity).isPresent())
      return new ResponseEntity<Client>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<Client>(HttpStatus.BAD_REQUEST);
  }

  @PutMapping("")
  public ResponseEntity<Client> update(@RequestBody Client entity) {
    if (clientService.save(entity).isPresent())
      return new ResponseEntity<Client>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<Client>(HttpStatus.BAD_REQUEST);
  }

  @DeleteMapping("/{fiscalCode}")
  public ResponseEntity<Client> delete(@PathVariable("fiscalCode") String fiscalCode) {
    if (clientService.delete(fiscalCode).isPresent())
      return new ResponseEntity<Client>(HttpStatus.OK);
    else
      return new ResponseEntity<Client>(HttpStatus.NOT_FOUND);
  }
}
