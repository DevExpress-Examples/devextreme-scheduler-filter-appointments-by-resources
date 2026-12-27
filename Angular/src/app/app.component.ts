import { Component, signal } from '@angular/core';
import { DxTagBoxModule, DxSchedulerModule } from 'devextreme-angular';
import type { DxTagBoxTypes } from 'devextreme-angular/ui/tag-box';
import type { DxSchedulerTypes } from 'devextreme-angular/ui/scheduler';
import { AppService, type Resource } from './app.service';

@Component({
  imports: [DxSchedulerModule, DxTagBoxModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [AppService],
})
export class AppComponent {
  dataSource: DxSchedulerTypes.Appointment[];

  currentDate: Date = new Date('2021-04-26T10:00:00.000Z');

  assignees = signal<Resource[]>([]);

  places: Resource[];

  allAssignees: Resource[];

  defaultSelectedAssignees: number[];

  views = ['day'];

  groups = ['assigneeId'];

  constructor(private readonly service: AppService) {
    this.dataSource = service.getAppointments();
    this.assignees.set(service.getAssignees());
    this.allAssignees = service.getAssignees();
    this.places = service.getPlaces();
    this.defaultSelectedAssignees = this.allAssignees.map((item) => item.id);
  }

  onTagBoxValueChanged(e: DxTagBoxTypes.ValueChangedEvent): void {
    this.assignees.set(this.allAssignees.filter((item) => e.value.includes(item.id)));
  }
}
