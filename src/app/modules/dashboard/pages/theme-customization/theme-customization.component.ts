import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-theme-customization',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './theme-customization.component.html',
  styleUrls: ['./theme-customization.component.css']
})
export class ThemeCustomizationComponent {
  primaryColor = '#3B82F6';
  secondaryColor = '#1F2937';
  accentColor = '#10B981';
  logoUrl = '';
  companyName = 'My Store';

  themes = [
    { name: 'Blue', primary: '#3B82F6', secondary: '#1F2937', accent: '#10B981' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#2D1B69', accent: '#EC4899' },
    { name: 'Green', primary: '#10B981', secondary: '#1F2937', accent: '#F59E0B' },
    { name: 'Red', primary: '#EF4444', secondary: '#2D2D2D', accent: '#FBBF24' }
  ];

  previewStyles = () => ({
    '--primary-color': this.primaryColor,
    '--secondary-color': this.secondaryColor,
    '--accent-color': this.accentColor
  } as any);

  selectTheme(theme: any) {
    this.primaryColor = theme.primary;
    this.secondaryColor = theme.secondary;
    this.accentColor = theme.accent;
  }

  handleLogoUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.logoUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  saveTheme() {
    const themeConfig = {
      primaryColor: this.primaryColor,
      secondaryColor: this.secondaryColor,
      accentColor: this.accentColor,
      logoUrl: this.logoUrl,
      companyName: this.companyName
    };
    console.log('Theme saved:', themeConfig);
    alert('Theme customization saved successfully!');
  }

  exportTheme() {
    const themeConfig = {
      primaryColor: this.primaryColor,
      secondaryColor: this.secondaryColor,
      accentColor: this.accentColor,
      companyName: this.companyName
    };
    const dataStr = JSON.stringify(themeConfig, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nashpay-theme.json';
    link.click();
  }
}
