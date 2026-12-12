import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';


@Component({
  selector: 'app-see-preventive-dashboard',
  templateUrl: './see-preventive-dashboard.component.html',
  styleUrls: ['./see-preventive-dashboard.component.css']
})
export class SeePreventiveDashboardComponent {
  private baseUrl = 'http://localhost:9999/api';
  preventives$: Observable<any[]>;


  // Cliente
  clients$: Observable<any[]>;
  getData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/clients`);
  }
  // _______________


  // Immobili
  // realEstate$: Observable<any[]>;
  // getRealEstate(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.baseUrl}/realEstate`);
  // }
  // _______________

  constructor(private http: HttpClient) { }

  ngOnInit(): void {

    this.preventives$ = this.getPreventive();
  }

  getPreventive(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/preventives`);
  }

  // delete
  deletePreventivo(preventive: any): void {
    const url = `${this.baseUrl}/preventives`;
    this.http.delete(url, { body: preventive.id }).subscribe(
      () => {
        this.preventives$ = this.getPreventive();
        window.alert('Il Preventivo del cliente con CF: ' + preventive.id.fiscalCode +' della seguente data: '+ preventive.id.date  +' è stato cancellato!');
      },
      (error) => {
        console.error('Error deleting preventive:', error);
      }
    );
  }

  // Metodo ricerca preventivi
  searchPreventive(keyword: string): void {
    this.preventives$ = this.getPreventive().pipe(
      map((preventives) => {
        if (!keyword.trim()) {
          return preventives;
        } else {
          return preventives.filter((preventive) => {
            return (
              preventive.id.fiscalCode
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              preventive.id.date
                .toString()
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||
              preventive.real_Estate_codes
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
      this.searchPreventive((event.target as HTMLInputElement).value);
    }
  }

  // Elimina tutti i preventivi
  deleteAllPreventives(): void {
    this.http.delete(`${this.baseUrl}/preventives/deleteAll`, { responseType: 'text' })
      .subscribe(
        (response) => {
          console.log('Tutti i preventivi sono stati eliminati con successo.');
          // Aggiorna la lista dei preventivi dopo l'eliminazione
          this.preventives$ = this.getPreventive();
        },
        (error) => {
          console.error('Si è verificato un errore durante l\'eliminazione di tutti i preventivi:', error);
        }
      );
  }

  // Filtra i codici immobili vuoti
  getFilteredRealEstateCodes(codes: string): string[] {
    return codes.split(';').map(code => code.trim()).filter(code => code);
  }

// Creazione PDF________________________________________________________________________________________________________________________________________________________________________________________________________________________________

  // Metodo per ottenere i dati completi del cliente__________________________________________________________________________________
  getClientData(fiscalCode: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/clients/${fiscalCode}`);
  }
  // Metodo per ottenere i dati completi delle case__________________________________________________________________________________
  getCaseData(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/realEstate/${id}`);
  }


  async generatePDF(preventive: any): Promise<void> {
     const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    const styles = {
        header: {
            fontSize: 32,
            textColor: '#000000',
            fontFamily: 'bold',
            align: 'center',
        },
        label: {
            fontSize: 15,
            textColor: '#000000',
            fontFamily: 'normal',
            fontWeight: 'normal',
            lineHeight: 6,
        },
        footer: {
            fontSize: 11,
            textColor: '#b89e14',
        },
    };

    const titleBackgroundColor = '#fce42f';

    doc.setFillColor(titleBackgroundColor);
    doc.rect(0, 0, doc.internal.pageSize.width, 25, 'F');
    doc.setFont(undefined, styles.header.fontFamily);
    doc.setFontSize(styles.header.fontSize);
    doc.setTextColor(styles.header.textColor);
    doc.text('Preventivo', doc.internal.pageSize.width / 2, 18, {
        align: 'center',
    });
    doc.setDrawColor('#000000');
    doc.setLineWidth(2.8);
    doc.line(70, 20, 140, 20);
    doc.addImage(
      '../../../assets/img_titolo.png',
      'PNG',
      9,
      doc.internal.pageSize.height - 302,
      37,
      37
    );

    // Ottieni i dati completi del cliente
    this.getClientData(preventive.id.fiscalCode).subscribe((clientData) => {
        doc.setFont(undefined, styles.label.fontFamily);
        doc.setFontSize(styles.label.fontSize);
        doc.setTextColor(styles.label.textColor);

        doc.setDrawColor('#b89e14');
        doc.setLineWidth(0.8);
        doc.line(10, 280, 200, 280);

        doc.text(`Codice Fiscale: ${clientData.fiscalCode}`, 10, 35);
        doc.text(`Nome Cliente: ${clientData.name || 'N/D'}`, 10, 41 + styles.label.lineHeight);
        doc.text(`Cognome Cliente: ${clientData.surname || 'N/D'}`, 10, 47 + 2 * styles.label.lineHeight);
        doc.text(`Numero di Telefono: +39 ${clientData.number || 'N/D'}`, 10, 53 + 3 * styles.label.lineHeight);

        doc.text(`Data Creazione: ${preventive.id.date}`, 10, 59 + 4 * styles.label.lineHeight);

        doc.text('Immobili:', 10, 98);

        let yPosition = 105;
        let totaleCosto = 0;
        const initialYPosition = yPosition;
        const estateIds = preventive.real_Estate_codes.split(';').filter(id => id.trim() !== '');
        const estateObservables = estateIds.slice(0, 5).map(estateId => this.getCaseData(estateId.trim()));

        forkJoin(estateObservables).subscribe((estateDataArray: any[]) => {
            estateDataArray.forEach((estateData, index) => {
                const estateId = estateIds[index];
                doc.text(`Immobile numero: ${estateId}`, 20, yPosition+1);
                yPosition += 8;

                // Aggiungi dettagli dell'immobile
                doc.text(`Superficie: ${estateData.sup || 'N/D'} m²`, 30, yPosition);
                doc.text(`Anno: ${estateData.year || 'N/D'}`, 30, yPosition + 7);
                doc.text(`Costo: ${estateData.y_cost || 'N/D'} €`, 30, yPosition + 14);
                totaleCosto = totaleCosto + estateData.y_cost;
                yPosition += 21;
                doc.line(20, yPosition -5, 73, yPosition - 5);
            });

            const rectangleHeight = yPosition - initialYPosition + 5;
            doc.setDrawColor('#000000'); // Imposta il colore del rettangolo
            doc.rect(17, initialYPosition - 5, 70, rectangleHeight);

            // Totale:
            doc.rect(130, doc.internal.pageSize.height - 125, 65, doc.internal.pageSize.height - 285);
            doc.text(`Costo Totale: ${totaleCosto} €`, 135, doc.internal.pageSize.height - 117.5);


            doc.addImage(
                '../../../assets/logo.png',
                'PNG',
                140,
                doc.internal.pageSize.height - 84,
                50,
                50
            );

            doc.addImage('../../../assets/star.png','PNG',10,doc.internal.pageSize.height - 35,15,15);
            doc.addImage('../../../assets/star.png','PNG',30,doc.internal.pageSize.height - 35,15,15);
            doc.addImage('../../../assets/star.png','PNG',50,doc.internal.pageSize.height - 35,15,15);
            doc.addImage('../../../assets/star.png','PNG',70,doc.internal.pageSize.height - 35,15,15);
            doc.addImage('../../../assets/star.png','PNG',90,doc.internal.pageSize.height - 35,15,15);

            doc.addImage('../../../assets/assistenza.png','PNG',130,doc.internal.pageSize.height - 175,25,25);
            doc.addImage('../../../assets/esperienza.png','PNG',150,doc.internal.pageSize.height - 215,25,25);
            doc.addImage('../../../assets/precisione.png','PNG',130,doc.internal.pageSize.height - 255,25,25);

            doc.setFontSize(styles.footer.fontSize);
            doc.setTextColor(styles.footer.textColor);
            doc.text(
                'Gestito da parte del team di sviluppo |Devs_LORE| 2024, Aggenzia Ø (IMMOBILIA.RE). Il Re degli immobiliari',
                doc.internal.pageSize.width / 2,
                doc.internal.pageSize.height - 10,
                { align: 'center' }
            );

            doc.save(`preventivo_per_${preventive.id.fiscalCode}.pdf`);
        });
    });
}

}
