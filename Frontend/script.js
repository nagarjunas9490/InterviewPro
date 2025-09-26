// API Configuration
// Configure this to point to your Spring Boot backend
// For development: http://localhost:8080/api/interviews
// For production: adjust to your backend URL
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
    ? 'http://localhost:8080/api/interviews'  // Spring Boot development server
    : '/api/interviews';  // Same origin for production

// Utility Functions
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Find a good place to insert the alert
    const container = document.querySelector('.container, .form-container, main');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 5000);
    }
}

function showSpinner(container) {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.id = 'loading-spinner';
    container.appendChild(spinner);
}

function hideSpinner() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner && spinner.parentNode) {
        spinner.parentNode.removeChild(spinner);
    }
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// API Functions
async function createInterview(interviewData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(interviewData)
        });
        
        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('Invalid interview data. Please check all required fields.');
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            throw new Error('Cannot connect to backend server. Please ensure your Spring Boot application is running on port 8080 with CORS enabled.');
        }
        console.error('Error creating interview:', error);
        throw error;
    }
}

async function getAllInterviews() {
    try {
        const response = await fetch(API_BASE_URL);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('API endpoint not found. Please ensure your Spring Boot backend is running and includes a GET /api/interviews endpoint for listing all interviews.');
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            throw new Error('Cannot connect to backend server. Please ensure your Spring Boot application is running on port 8080 with CORS enabled.');
        }
        console.error('Error fetching interviews:', error);
        throw error;
    }
}

async function getInterview(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching interview:', error);
        throw error;
    }
}

async function updateInterview(id, interviewData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(interviewData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error updating interview:', error);
        throw error;
    }
}

async function deleteInterview(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return true;
    } catch (error) {
        console.error('Error deleting interview:', error);
        throw error;
    }
}

// Form Handling Functions
function handleScheduleForm() {
    const form = document.getElementById('scheduleForm');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const interviewData = {
            candidateName: formData.get('candidateName'),
            position: formData.get('position'),
            interviewDate: formData.get('interviewDate'),
            interviewTime: formData.get('interviewTime'),
            interviewType: formData.get('interviewType'),
            interviewerName: formData.get('interviewerName'),
            notes: formData.get('notes')
        };
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        try {
            submitButton.textContent = 'Scheduling...';
            submitButton.disabled = true;
            
            const result = await createInterview(interviewData);
            
            showAlert('Interview scheduled successfully!', 'success');
            form.reset();
            
            // Redirect after a short delay
            setTimeout(() => {
                window.location.href = 'interviews.html';
            }, 2000);
            
        } catch (error) {
            showAlert('Error scheduling interview. Please try again.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

function handleEditForm() {
    const form = document.getElementById('editForm');
    if (!form) return;
    
    // Get interview ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const interviewId = urlParams.get('id');
    
    if (!interviewId) {
        showAlert('Invalid interview ID', 'error');
        return;
    }
    
    // Load interview data
    loadInterviewForEdit(interviewId);
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const interviewData = {
            candidateName: formData.get('candidateName'),
            position: formData.get('position'),
            interviewDate: formData.get('interviewDate'),
            interviewTime: formData.get('interviewTime'),
            interviewType: formData.get('interviewType'),
            interviewerName: formData.get('interviewerName'),
            notes: formData.get('notes')
        };
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        try {
            submitButton.textContent = 'Updating...';
            submitButton.disabled = true;
            
            await updateInterview(interviewId, interviewData);
            
            showAlert('Interview updated successfully!', 'success');
            
            // Redirect after a short delay
            setTimeout(() => {
                window.location.href = 'interviews.html';
            }, 2000);
            
        } catch (error) {
            showAlert('Error updating interview. Please try again.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

async function loadInterviewForEdit(id) {
    try {
        const interview = await getInterview(id);
        
        // Populate form fields
        document.getElementById('candidateName').value = interview.candidateName || '';
        document.getElementById('position').value = interview.position || '';
        document.getElementById('interviewDate').value = interview.interviewDate || '';
        document.getElementById('interviewTime').value = interview.interviewTime || '';
        document.getElementById('interviewType').value = interview.interviewType || '';
        document.getElementById('interviewerName').value = interview.interviewerName || '';
        document.getElementById('notes').value = interview.notes || '';
        
    } catch (error) {
        showAlert('Error loading interview data', 'error');
    }
}

// Interview Display Functions
async function loadInterviews() {
    const container = document.getElementById('interviewsContainer');
    if (!container) return;
    
    try {
        showSpinner(container);
        
        const interviews = await getAllInterviews();
        
        hideSpinner();
        
        if (interviews.length === 0) {
            container.innerHTML = `
                <div class="text-center">
                    <h3>No interviews scheduled</h3>
                    <p>Start by scheduling your first interview!</p>
                    <a href="schedule.html" class="btn btn-primary">Schedule Interview</a>
                </div>
            `;
            return;
        }
        
        container.innerHTML = interviews.map(interview => `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">${interview.candidateName || 'Unknown Candidate'}</div>
                </div>
                <div class="card-body">
                    <p class="card-text"><strong>Position:</strong> ${interview.position || 'Not specified'}</p>
                    <p class="card-text"><strong>Date:</strong> ${interview.interviewDate || 'Not set'}</p>
                    <p class="card-text"><strong>Time:</strong> ${interview.interviewTime || 'Not set'}</p>
                    <p class="card-text"><strong>Type:</strong> ${interview.interviewType || 'Not specified'}</p>
                    <p class="card-text"><strong>Interviewer:</strong> ${interview.interviewerName || 'Not assigned'}</p>
                    
                    <div class="mt-3">
                        <a href="interview-details.html?id=${interview.id}" class="btn btn-primary">View Details</a>
                        <button onclick="deleteInterviewConfirm(${interview.id})" class="btn btn-secondary">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        hideSpinner();
        container.innerHTML = `
            <div class="alert alert-error">
                <h3>Error Loading Interviews</h3>
                <p>Unable to load interviews. Please check your connection and try again.</p>
                <button onclick="loadInterviews()" class="btn btn-primary mt-2">Retry</button>
            </div>
        `;
    }
}

async function loadInterviewDetails() {
    const container = document.getElementById('interviewDetails');
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const interviewId = urlParams.get('id');
    
    if (!interviewId) {
        container.innerHTML = '<div class="alert alert-error">Invalid interview ID</div>';
        return;
    }
    
    try {
        showSpinner(container);
        
        const interview = await getInterview(interviewId);
        
        hideSpinner();
        
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">${interview.candidateName || 'Unknown Candidate'}</div>
                </div>
                <div class="card-body">
                    <div class="mb-3">
                        <strong>Position:</strong> ${interview.position || 'Not specified'}
                    </div>
                    <div class="mb-3">
                        <strong>Interview Date:</strong> ${interview.interviewDate || 'Not set'}
                    </div>
                    <div class="mb-3">
                        <strong>Interview Time:</strong> ${interview.interviewTime || 'Not set'}
                    </div>
                    <div class="mb-3">
                        <strong>Interview Type:</strong> ${interview.interviewType || 'Not specified'}
                    </div>
                    <div class="mb-3">
                        <strong>Interviewer:</strong> ${interview.interviewerName || 'Not assigned'}
                    </div>
                    <div class="mb-3">
                        <strong>Notes:</strong> 
                        <p>${interview.notes || 'No notes available'}</p>
                    </div>
                    
                    <div class="mt-4">
                        <a href="interview-details.html?id=${interview.id}&edit=true" class="btn btn-primary">Edit Interview</a>
                        <button onclick="deleteInterviewConfirm(${interview.id})" class="btn btn-secondary">Delete Interview</button>
                        <a href="interviews.html" class="btn btn-secondary">Back to List</a>
                    </div>
                </div>
            </div>
        `;
        
    } catch (error) {
        hideSpinner();
        container.innerHTML = `
            <div class="alert alert-error">
                <h3>Error Loading Interview</h3>
                <p>Unable to load interview details. Please try again.</p>
                <a href="interviews.html" class="btn btn-primary">Back to List</a>
            </div>
        `;
    }
}

// Delete Confirmation
function deleteInterviewConfirm(id) {
    if (confirm('Are you sure you want to delete this interview? This action cannot be undone.')) {
        deleteInterviewHandler(id);
    }
}

async function deleteInterviewHandler(id) {
    try {
        await deleteInterview(id);
        showAlert('Interview deleted successfully!', 'success');
        
        // Refresh the current page
        if (window.location.pathname.includes('interviews.html')) {
            loadInterviews();
        } else {
            setTimeout(() => {
                window.location.href = 'interviews.html';
            }, 1000);
        }
        
    } catch (error) {
        showAlert('Error deleting interview. Please try again.', 'error');
    }
}

// Mobile Navigation
function setupMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', () => {
    setupMobileNavigation();
    
    // Check which page we're on and initialize accordingly
    const path = window.location.pathname;
    
    if (path.includes('schedule.html')) {
        handleScheduleForm();
    } else if (path.includes('interviews.html')) {
        loadInterviews();
    } else if (path.includes('interview-details.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('edit') === 'true') {
            handleEditForm();
        } else {
            loadInterviewDetails();
        }
    }
});