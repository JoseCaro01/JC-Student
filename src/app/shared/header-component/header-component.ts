import { AfterViewInit, Component, computed, ElementRef, OnInit, Signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Router, RouterModule } from '@angular/router';
import { RouteService, ThemeService } from '../../core';
import { Dropdown } from 'bootstrap';
import { AuthRepository } from '../../features/auth/domain';
type HeaderTabs = 'hero' | 'aboutMe' | 'projects' | '';

@Component({
  selector: 'app-header-component',
  imports: [CommonModule, TranslateModule, RouterModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss'
})
export class HeaderComponent implements AfterViewInit {



  @ViewChild('dropdownButton', { static: true }) dropdownBtn!: ElementRef<HTMLButtonElement>;
  private dropdownInstance!: Dropdown;
  private currentRoute: Signal<'courses' | 'students' | 'assignments' | 'projects' | ''> = computed(() => {
    const url = this.routeService.currentRoute()
    if (url) {
      const value = url.split('/')[1]
      return value as 'courses' | 'students' | 'assignments' | 'projects' | '';
      /*
        if(value ==='course'){
  
        }else if(value==='students'){
          
        }else if(value === 'assignments'){
  
        }else if(value === 'projects'){
          return 
        }
        return url.split('/')[1] == 'courses' ? 'courses' : 'students';*/
    }
    return '';
  })
  isDark = computed(() =>
    this.themeService.theme() === 'dark'
  );

  constructor(public themeService: ThemeService, private routeService: RouteService, private authRepository: AuthRepository) { }


  ngAfterViewInit(): void {
    this.dropdownInstance = new Dropdown(this.dropdownBtn.nativeElement, {
      autoClose: true
    });
  }


  getActiveRoute(route: string): string {
    const isActive = this.currentRoute() === route;
    if (!isActive) return 'link-secondary';
    return this.isDark() ? 'link-light' : 'link-dark';
  }

  toggleDropdown() {
    this.dropdownInstance.toggle();
  }

  changeTheme() {
    this.themeService.toggleTheme()
    this.dropdownInstance.hide();
  }

  signOut() {
    this.authRepository.logout();
    location.reload();

  }





}
