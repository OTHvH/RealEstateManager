import { HttpClient } from '@angular/common/http';
import { Component, Injectable, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
@Component({
  selector: 'app-search-bar-dashboard',
  templateUrl: './search-bar-dashboard.component.html',
  styleUrls: ['./search-bar-dashboard.component.css'],
})
export class SearchBarDashboardComponent implements OnInit {
  private baseUrl = 'http://localhost:9999/api';

  realEstate$: Observable<any[]>;
  searchForm: any = {};

  constructor(private http: HttpClient, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.realEstate$ = this.getRealEstate();

    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.searchForm.id = params['id'];
        this.searchFormID(this.searchForm.id);
      }
    });
  }

  getRealEstate(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/realEstate`);
  }

  // delete
  deleteRealEstate(realEstate: any): void {
    const url = `${this.baseUrl}/realEstate/${realEstate.id}`;
    this.http.delete(url).subscribe(
      () => {
        this.realEstate$ = this.getRealEstate();
        window.alert('Immobile con ID = '+realEstate.id +' è stato cancellato!');
      },
      (error) => {
        console.error('Error deleting real estate:', error);
      }
    );
  }

  // barra di ricerca
  toggleSearch() {
    const wrapper = document.querySelector('.wrapper');
    const searchBtn = document.querySelector('.search-btn');
    const searchData = document.querySelector('.search-data');
    const closeBtn = document.querySelector('.close-btn');

    if (wrapper.classList.contains('active')) {
      searchData.classList.remove('fadeIn');
      closeBtn.classList.remove('fadeIn');
      searchBtn.classList.remove('fadeOut');
      wrapper.classList.remove('active');
    } else {
      searchData.classList.add('fadeIn');
      closeBtn.classList.add('fadeIn');
      searchBtn.classList.add('fadeOut');
      wrapper.classList.add('active');
    }
  }

  // Metodo di ricerca case
  searchRealEstate(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return (
              realEstate.id
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              realEstate.sup
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              realEstate.age
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              realEstate.n_rooms
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              realEstate.y_cost
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              realEstate.year
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase())
            );
          });
        }
      })
    );
  }

  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      this.searchRealEstate(event.target['value']);
    }
  }

  formSearch(): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        return realEstates.filter((realEstate) => {
          return (
            (!this.searchForm.id || realEstate.id.toString() === this.searchForm.id.trim()) &&
            (!this.searchForm.sup || realEstate.sup.toString() === this.searchForm.sup.trim()) &&
            (!this.searchForm.age || realEstate.age.toString() === this.searchForm.age.trim()) &&
            (!this.searchForm.n_rooms || realEstate.n_rooms.toString() === this.searchForm.n_rooms.trim()) &&
            (!this.searchForm.y_cost || realEstate.y_cost.toString() === this.searchForm.y_cost.trim()) &&
            (!this.searchForm.year || realEstate.year.toString() === this.searchForm.year.trim())
          );
        });
      })
    );
  }

  // ricerca ID
  searchFormID(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.id && realEstate.id.toString() === keyword.trim();
          });
        }
      })
    );
  }

  // ricerca Superfice
  searchFormSup(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.sup && realEstate.sup.toString() === keyword.trim();
          });
        }
      })
    );
  }

  // ricerca Età
  searchFormAge(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.age && realEstate.age.toString() === keyword.trim();
          });
        }
      })
    );
  }

  // ricerca numero di stanze
  searchFormRooms(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.n_rooms && realEstate.n_rooms.toString() === keyword.trim();
          });
        }
      })
    );
  }

  // ricerca Costo
  searchFormCost(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.y_cost && realEstate.y_cost.toString() === keyword.trim();
          });
        }
      })
    );
  }

  // ricerca Anno
  searchFormYear(keyword: string): void {
    this.realEstate$ = this.getRealEstate().pipe(
      map((realEstates) => {
        if (!keyword || !keyword.trim()) {
          return realEstates;
        } else {
          return realEstates.filter((realEstate) => {
            return realEstate.year && realEstate.year.toString() === keyword.trim();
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

  // EDIT ------------------------------------------------------------------------------------------
  editMode: boolean = false;
  editForm: any = {};

  editRealEstate(realEstate: any): void {
    this.editMode = true;
    this.editForm = { ...realEstate };
  }

  // Update immobile
  updateRealEstate(): void {
    const url = `${this.baseUrl}/realEstate`;
    this.http.put(url, this.editForm).subscribe(
      () => {
        this.realEstate$ = this.getRealEstate();
        window.alert('Immobile con ID = ' + this.editForm.id + ' è stato aggiornato!');
        this.editMode = false;
      },
      (error) => {
        console.error('Error updating real estate:', error);
        this.editMode = false;
      }
    );
  }

  // ADD ---------------------------------------------------------------------------------------------
  addMode: boolean = false;
  addForm: any = {};

  // Method to toggle add mode
  toggleAddMode(): void {
    this.addMode = !this.addMode;
  }

  addRealEstate(): void {
    this.getRealEstate().subscribe((realEstates) => {
      realEstates.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));

      // Trovo il prossimo ID disponibile
      let newId = 1;
      for (let realEstate of realEstates) {
        if (parseInt(realEstate.id, 10) === newId) {
          newId++;
        } else {
          break;
        }
      }

      // Assegna il nuovo ID come stringa al form
      this.addForm.id = newId.toString();

      // aggiunta del nuovo immobile
      const url = `${this.baseUrl}/realEstate`;
      this.http.post(url, this.addForm).subscribe(
        () => {
          if (!this.addForm.id || this.addForm.id == "0") {
            window.alert('Non si accettano i valori 0 e null nel ID!');
            this.addMode = false;
            console.log(this.addForm.id);
            return;
          }
          this.realEstate$ = this.getRealEstate();
          window.alert('Nuovo immobile aggiunto con successo!');
          this.addMode = false;
          this.addForm = {};
        },
        (error) => {
          console.error('Error adding real estate:', error);
          this.addMode = false;
        }
      );
    });
  }



}
