import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Chef, Booking } from '../../models/chef';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  chefs: Chef[] = [];
  filteredChefs: Chef[] = [];
  searchQuery: string = '';
  selectedChef: Chef | null = null;
  
  startDate: string = '';
  endDate: string = '';
  message: string = '';
  messageType: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadChefs();
  }

  loadChefs() {
    this.apiService.getChefs().subscribe({
      next: (data) => {
        this.chefs = data;
        this.filteredChefs = data;
        console.log("Séfek betöltve:", data);
      },
      error: (err) => {
        console.error(err);
        this.showMsg("Hiba a séfek betöltésekor! Ellenőrizd az internetet.", "danger");
      }
    });
  }

  onSearch() {
    const q = this.searchQuery.toLowerCase();
    this.filteredChefs = this.chefs.filter(c => 
      c.name.toLowerCase().includes(q) || c.cuisine.toLowerCase().includes(q)
    );
  }

  selectChef(chef: Chef) {
    this.selectedChef = chef;
    this.message = '';
  }

  submitBooking() {
    if (!this.selectedChef || !this.startDate || !this.endDate) {
      this.showMsg("Tölts ki minden mezőt!", "danger");
      return;
    }
    const bookingData: Booking = {
      uid: 101,
      chefId: this.selectedChef.id,
      startDate: this.startDate,
      endDate: this.endDate,
      dailyRate: this.selectedChef.daily_rate,
      baseFee: 50
    };

    this.apiService.saveBooking(bookingData).subscribe({
      next: (res) => {
        this.showMsg("Sikeres foglalás!", "success");
        this.resetForm();
      },
      error: (err) => {
        console.error("Backend hiba:", err);
        const errorMsg = err.error?.message || "Sikertelen foglalás! (Backend hiba)";
        this.showMsg(errorMsg, "danger");
      }
    });
  }

  resetForm() {
    this.selectedChef = null;
    this.startDate = '';
    this.endDate = '';
  }

  showMsg(txt: string, type: string) {
    this.message = txt;
    this.messageType = type;
  }
}