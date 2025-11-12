package Devs.Lore.estate_CRUD.controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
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

import Devs.Lore.estate_CRUD.domains.Preventive;
import Devs.Lore.estate_CRUD.domains.PreventiveId;
import Devs.Lore.estate_CRUD.repositories.PreventiveRepository;
import Devs.Lore.estate_CRUD.services.PreventiveService;

@RestController
@RequestMapping(path = "/api/preventives", produces = "application/json")
@CrossOrigin
(
  origins = "*", methods = 
  {
    RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE,
    RequestMethod.PUT 
  },
  maxAge = 3600
)
public class PreventiveController {
    
  @Autowired
  PreventiveRepository preventiveRepository;

  PreventiveService preventiveService;

  public PreventiveController(PreventiveService preventiveService) 
  {
    this.preventiveService = preventiveService;
  }

  @GetMapping("")
  public ResponseEntity<List<Preventive>> list() 
  {
    return new ResponseEntity<List<Preventive>>(preventiveRepository.findAll(),HttpStatus.OK);
  }


  @GetMapping("/get")
public ResponseEntity<Preventive> get(@RequestParam String fiscalCode, @RequestParam String date) {
    PreventiveId id = new PreventiveId(fiscalCode, date);
    Optional<Preventive> preventive = preventiveService.findById(id);
    return preventive.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
    .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
}


  @PostMapping("")
  public ResponseEntity<Preventive> add(@RequestBody Preventive entity) 
  {
    System.out.println(entity);
    if (preventiveService.save(entity).isPresent())
      return new ResponseEntity<Preventive>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<Preventive>(HttpStatus.BAD_REQUEST);
  }

  @PutMapping("")
  public ResponseEntity<Preventive> update(@RequestBody Preventive entity) {
    if (preventiveService.save(entity).isPresent())
      return new ResponseEntity<Preventive>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<Preventive>(HttpStatus.BAD_REQUEST);
  }

  @DeleteMapping("")
  public ResponseEntity<Preventive> delete(@RequestBody PreventiveId entity) 
  { 
    System.out.println(entity);
    Optional<Preventive> o = preventiveService.findById(entity);
    if (preventiveService.findById(entity).isPresent())
    {
      preventiveService.delete(entity);
      return new ResponseEntity<Preventive>(o.get(),HttpStatus.OK);
    }
      
    else
      return new ResponseEntity<Preventive>(HttpStatus.NOT_FOUND);
  }


  @DeleteMapping("/deleteAll")
  public ResponseEntity<String> deleteAllPreventives() {
    try {
      preventiveRepository.deleteAll();
      return new ResponseEntity<>("Tutti i preventivi sono stati eliminati con successo.", HttpStatus.OK);
    } catch (Exception e) {
      return new ResponseEntity<>("Si è verificato un errore durante l'eliminazione di tutti i preventivi.", HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
