import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Preventive } from './preventive.model';
import { PreventiveService } from './preventive.service';

@Component({
  selector: 'app-preventive-dashboard',
  templateUrl: './preventive-dashboard.component.html',
  styleUrls: ['./preventive-dashboard.component.css']
})
export class PreventiveDashboardComponent implements OnInit {
  preventiveResults: any[] = [];
  preventives: Preventive[] = [];
  operationSuccessMessage: string = '';
  operationErrorMessage: string;
  fiscalCode: string = '';
  showClientListPopup: boolean = false;
  clients: { fiscalCode: string, name: string, surname: string }[] = [];

  constructor(private preventiveService: PreventiveService) { }

  preventiveCriteria: { n_rooms: string, sup: string, age: string, range: string } = {
    n_rooms: '',
    sup: '',
    age: '',
    range: '',
  };

  @ViewChild('preventiveForm') preventiveForm!: NgForm;

  ngOnInit(): void {
    // Carica i dati dei clienti all'inizializzazione
    this.loadClients();
  }

  loadClients() {
    this.preventiveService.getClients().subscribe(
      (data: { fiscalCode: string, name: string, surname: string }[]) => {
        this.clients = data;
      },
      error => {
        console.error('Error fetching clients:', error);
        this.operationErrorMessage = 'Errore nel recupero dei clienti.';
      }
    );
  }

  loadPreventives() {
    this.preventiveService.getPreventives().subscribe(
      (data: Preventive[]) => {
        this.preventives = data;
      },
      error => {
        console.error('Error fetching preventives:', error);
        this.operationErrorMessage = 'Errore nel recupero dei preventivi.';
      }
    );
  }

  onSubmit() {
    if (this.preventiveForm.valid) {
      const newPreventive: Preventive = {
        id: { fiscalCode: '', date: '' },
        realEstateCodes: '',
        ...this.preventiveCriteria
      };

      this.preventiveService.addPreventive(newPreventive).subscribe(
        (data: Preventive) => {
          this.preventives.push(data);
          this.resetForm();
          this.operationSuccessMessage = 'Preventivo aggiunto con successo.';
          console.log('Preventive added successfully:', data);
        },
        error => {
          console.error('Error adding preventive:', error);
          this.operationErrorMessage = 'Errore durante l\'aggiunta del preventivo.';
        }
      );
    }
  }

  openTabellaClienti() {
    window.open("http://localhost:4200/search-client");
  }

  resetForm() {
    this.preventiveForm.resetForm();
    window.alert('Preventivo cancellato con successo.');
  }

  openClientListPopup() {
    this.showClientListPopup = true;
  }
  closeClientListPopup() {
    this.showClientListPopup = false;
  }

  selectClient(client: { fiscalCode: string, name: string, surname: string }) {
    this.fiscalCode = client.fiscalCode;
    this.closeClientListPopup();
  }

  preventiveSaving() {
    const selectedProperties = this.preventiveResults.filter(property => property.selected);
    if (selectedProperties.length === 0) {
      console.log('Nessun immobile selezionato.');
      window.alert('Attenzione!! Nessun immobile selezionato.');
      return;
    }
    const fiscalCode = this.fiscalCode;
    this.preventiveService.preventiveSaving(selectedProperties, fiscalCode).subscribe(
      (response) => {
        console.log(' 1 Preventive saved successfully:', selectedProperties, fiscalCode, response);
        window.alert('Preventivo salvato con successo.');
      },
      (error) => {
        console.error('Error saving preventive:', error);
      }
    );
  }


  numResults: number = 0;

  sendPreventiveRequest(criteria: {
    n_rooms?: string;
    sup?: string;
    age?: string;
    range?: string;
  }) {
    const formData = {
      n_rooms: criteria.n_rooms || '0',
      sup: criteria.sup || '0',
      age: criteria.age || '0',
      range: criteria.range || '0',
    };

    this.preventiveService.preventiveRequest(formData).subscribe(
      (data: any[]) => {
        this.preventiveResults = data;
        this.numResults = this.preventiveResults.length;
        console.log('Preventive request successful:', data);
        window.alert(
          'Richiesta avvenuta con successo. Si richiede di selezionare sotto tutti gli Immobili desiderati e immettere un codice fiscale del cliente (valido)'
        );
      },
      (error) => {
        console.error('Error sending preventive request:', error);
      }
    );
  }

  deleteAllPreventives() {
    this.operationSuccessMessage = 'Tutti i preventivi sono stati eliminati con successo.';
    console.log('All preventives deleted successfully.')
    this.preventiveResults = [];
    this.numResults = 0;
    window.alert('La lista Immobili è stata azzerata.');
  }

  cancelUpdate() {
    this.preventiveCriteria = {
      n_rooms: '',
      sup: '',
      age: '',
      range: '',
    };
  }


  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      this.preventiveSaving();
    }
  }

}
