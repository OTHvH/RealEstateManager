
import { HttpClient } from '@angular/common/http';
import { Component, Injectable, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
@Component({
  selector: 'app-search-client-dashboard',
  templateUrl: './search-client-dashboard.component.html',
  styleUrls: ['./search-client-dashboard.component.css']
})
export class SearchClientDashboardComponent implements OnInit {
  private baseUrl = 'http://localhost:9999/api';

  clients$: Observable<any[]>;
  searchForm: any = {};


  constructor(private http: HttpClient,private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.clients$ = this.getData();

    this.route.queryParams.subscribe(params => {
      if (params['fiscalCode']) {
        this.searchForm.id = params['fiscalCode'];
        this.searchFormFiscalCode(this.searchForm.id);
      }
    });
  }

  getData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/clients`);
  }


  // delete
  deleteCliente(client: any): void {
    const url = `${this.baseUrl}/clients/${client.fiscalCode}`;
    this.http.delete(url).subscribe(
      () => {
        this.clients$ = this.getData();
        window.alert('Il cliente con il sequente codice fiscale : '+client.fiscalCode +' è stato cancellato!');
      },
      (error) => {
        console.error('Error deleting client:', error);
        window.alert('Il cliente con il sequente codice fiscale : '+client.fiscalCode +' ha ancora preventivi associati!');
      }
    );
  }

  searchClient(keyword: string): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        if (!keyword.trim()) {
          return clients;
        } else {
          return clients.filter((client) => {
            return (
              client.fiscalCode.toLowerCase().includes(keyword.toLowerCase()) ||
              client.name.toLowerCase().includes(keyword.toLowerCase()) ||
              client.surname.toLowerCase().includes(keyword.toLowerCase()) ||
              client.number.toLowerCase().includes(keyword.toLowerCase())
            );
          });
        }
      })
    );
  }

  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      this.searchClient(event.target['value']);
    }
  }


  formSearch(): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        return clients.filter((client) => {
          return (
            (!this.searchForm.fiscalCode ||  (client.fiscalCode && this.cleanString(client.fiscalCode.toString()) === this.cleanString(this.searchForm.fiscalCode.trim())))&&
            (!this.searchForm.name || (client.name && this.cleanString(client.name).includes(this.cleanString(this.searchForm.name)))) &&
            (!this.searchForm.surname || (client.surname && this.cleanString(client.surname).includes(this.cleanString(this.searchForm.surname)))) &&
            (!this.searchForm.number || (client.number && this.cleanString(client.number.toString()) === this.cleanString(this.searchForm.number.trim())))
          );
        });
      })
    );
  }


  searchFormFiscalCode(keyword: string): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        if (!keyword || !keyword.trim()) {
          return clients;
        } else {
          return clients.filter((client) => {
            return client.fiscalCode && this.cleanString(client.fiscalCode.toString()) === this.cleanString(keyword.trim());
          });
        }
      })
    );
  }

  searchFormName(keyword: string): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        if (!keyword || !keyword.trim()) {
          return clients;
        } else {
          return clients.filter((client) => {
            return client.name && client.name.toLowerCase().includes(keyword.toLowerCase());
          });
        }
      })
    );
  }

  searchFormSurname(keyword: string): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        if (!keyword || !keyword.trim()) {
          return clients;
        } else {
          return clients.filter((client) => {
            return client.surname && client.surname.toLowerCase().includes(keyword.toLowerCase());
          });
        }
      })
    );
  }

  searchFormNumber(keyword: string): void {
    this.clients$ = this.getData().pipe(
      map((clients) => {
        if (!keyword || !keyword.trim()) {
          return clients;
        } else {
          return clients.filter((client) => {
            return client.number && this.cleanString(client.number.toString()) === this.cleanString(keyword.trim());
          });
        }
      })
    );
  }

  onKeyUp2(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      this.searchForm();
    }
  }

  cleanString(value: string): string {
    return value.toLowerCase().replace(/\s/g, ''); // Rimuove tutti gli spazi e converte in minuscolo
  }

  editMode: boolean = false;
  editForm: any = {};

  editClient(client: any): void {
    this.editMode = true;
    this.editForm = { ...client };
  }

  // Update client
  updateClient(): void {
    const url = `${this.baseUrl}/clients`;
    this.http.put(url, this.editForm).subscribe(
      () => {
        this.clients$ = this.getData();
        window.alert('Cliente con codice fiscale ' + this.editForm.fiscalCode + ' è stato aggiornato!');
        this.editMode = false;
      },
      (error) => {
        console.error('Error updating client:', error);
        this.editMode = false;
      }
    );
  }

//ADD---------------------------------------------------------------------------------------------

addMode: boolean = false;
addForm: any = {};

// Method to toggle add mode
toggleAddMode(): void {
  this.addMode = !this.addMode;
}

// Method to add new real estate
addClient(): void {
  const url = `${this.baseUrl}/clients`;
  this.http.post(url, this.addForm).subscribe(
    () => {
      this.clients$ = this.getData();
      window.alert('Nuovo Cliente: '+ this.addForm.name +', aggiunto con successo!');
      this.addMode = false;
    },
    (error) => {
      console.error('Error adding real estate:', error);
      this.addMode = false;
    }
  );
}



}

