package Devs.Lore.estate_CRUD.controllers;

import java.util.List;

import Devs.Lore.estate_CRUD.domains.RealEstate;
import Devs.Lore.estate_CRUD.repositories.RealEstateRepository;
import Devs.Lore.estate_CRUD.services.RealEstateService;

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
@RequestMapping(path = "/api/realEstate", produces = "application/json")
@CrossOrigin
(
  origins = "*", methods = 
  {
    RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE,
    RequestMethod.PUT 
  },
  maxAge = 3600
)
public class RealEstateController {
    
  @Autowired
  RealEstateRepository realEstateRepository;

  RealEstateService realEstateService;

  public RealEstateController(RealEstateService realEstateService) {
    this.realEstateService = realEstateService;
  }

  @GetMapping("")
  public ResponseEntity<List<RealEstate>> list() 
  {
    return new ResponseEntity<List<RealEstate>>(realEstateRepository.findAll(),HttpStatus.OK);
  }

  
  @GetMapping("/{id}")
  public ResponseEntity<RealEstate> get(@PathVariable("id") int id) {
    System.out.println(id);
    if (realEstateService.findById(id).isPresent())
      return new ResponseEntity<RealEstate>(realEstateService.findById(id).get(), HttpStatus.OK);
    // return ResponseEntity.ok().body(realEstateService.findById(id).get());
    else
      return new ResponseEntity<RealEstate>(HttpStatus.NOT_FOUND);
  }

  @PostMapping("")
  public ResponseEntity<RealEstate> add(@RequestBody RealEstate entity) 
  {
    if (realEstateService.save(entity).isPresent())
      return new ResponseEntity<RealEstate>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<RealEstate>(HttpStatus.BAD_REQUEST);
  }

  @PutMapping("")
  public ResponseEntity<RealEstate> update(@RequestBody RealEstate entity) 
  {
    if (realEstateService.save(entity).isPresent())
      return new ResponseEntity<RealEstate>(entity, HttpStatus.CREATED);
    else
      return new ResponseEntity<RealEstate>(HttpStatus.BAD_REQUEST);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<RealEstate> delete(@PathVariable("id") int id) 
  {
    if (realEstateService.delete(id).isPresent())
      return new ResponseEntity<RealEstate>(HttpStatus.OK);
    else
      return new ResponseEntity<RealEstate>(HttpStatus.NOT_FOUND);
  }
}
