import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ProjectService, Project } from '../../services/project-service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})

export class Projects implements OnInit {
  projects: Project[] = [];
  isLoading = false;
  editMode = false;
  addMode = false;
  selectedProject: Project | null = null;
  constructor(private projectService: ProjectService) {}

  // Form data for editing/adding
  formData: Omit<Project, '_id'> = {
    name: '',
    img: '',
    gitLink: ''
  };

  // For technologies input (comma-separated)
  technologiesInput = '';

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;
    this.projectService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading projects:', err);
        this.isLoading = false;
        // Add user-friendly error handling here
      }
    });
  }

  // Start adding new project
  startAdd(): void {
    this.addMode = true;
    this.editMode = false;
    this.selectedProject = null;
    this.resetForm();
  }

  // Start editing existing project
  startEdit(project: Project): void {
    this.editMode = true;
    this.addMode = false;
    this.selectedProject = project;

    // Populate form with existing data
    this.formData = {
      name: project.name,
      img: project.img,
      gitLink: project.gitLink
    };
  }

  // Save new project
  saveNewProject(): void {
    if (!this.validateForm()) {
      return;
    }

    this.projectService.createProject(this.formData).subscribe({
      next: (newProject) => {
        this.projects.push(newProject);
        this.addMode = false;
        this.resetForm();
        console.log('Project created successfully');
      },
      error: (err) => {
        console.error('Error creating project:', err);
        // Add user-friendly error handling here
      }
    });
  }

  // Save changes to existing project
  saveChanges(): void {
    if (!this.selectedProject || !this.validateForm()) {
      return;
    }

    this.projectService.updateProject(this.selectedProject._id, this.formData).subscribe({
      next: (updatedProject) => {
        // Update the project in the array
        const index = this.projects.findIndex(p => p._id === this.selectedProject!._id);
        if (index !== -1) {
          this.projects[index] = updatedProject;
        }
        this.editMode = false;
        this.selectedProject = null;
        this.resetForm();
        console.log('Project updated successfully');
      },
      error: (err) => {
        console.error('Error updating project:', err);
        // Add user-friendly error handling here
      }
    });
  }

  // Delete project
  deleteProject(project: Project): void {
    if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
      this.projectService.deleteProject(project._id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p._id !== project._id);
          console.log('Project deleted successfully');
        },
        error: (err) => {
          console.error('Error deleting project:', err);
          // Add user-friendly error handling here
        }
      });
    }
  }

  // Cancel editing/adding
  cancelEdit(): void {
    this.editMode = false;
    this.addMode = false;
    this.selectedProject = null;
    this.resetForm();
  }

  // Reset form data
  private resetForm(): void {
    this.formData = {
      name: '',
      img: '',
      gitLink: ''
    };
    this.technologiesInput = '';
  }

  // Validate form
  private validateForm(): boolean {
    if (!this.formData.name?.trim()) {
      console.error('Project name is required');
      return false;
    }

    if (!this.formData.img?.trim()) {
      console.error('Image URL is required');
      return false;
    }

    if (!this.formData.gitLink?.trim()) {
      console.error('GitHub link is required');
      return false;
    }

    return true;
  }
}
