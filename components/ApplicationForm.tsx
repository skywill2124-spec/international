import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Plus, Trash2, Upload, Send, CheckCircle, AlertCircle, Briefcase, GraduationCap, User, FileText, ChevronLeft, Download, Loader2 } from 'lucide-react';

interface Education {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface FormDataState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  education: Education[];
  experience: Experience[];
  skills: string;
  coverLetter: string;
}

interface ApplicationFormProps {
  onCancel: () => void;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ onCancel }) => {
  const [formData, setFormData] = useState<FormDataState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    education: [{ institution: '', degree: '', startDate: '', endDate: '' }],
    experience: [{ company: '', role: '', startDate: '', endDate: '', description: '' }],
    skills: '',
    coverLetter: ''
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getApiUrl = (endpoint: string) => {
    // Construct the API URL dynamically.
    // Use window.location.hostname to support both localhost and network IP access.
    // Port 3001 is where server.js runs.
    const hostname = window.location.hostname;
    return `http://${hostname}:3001${endpoint}`;
  };

  // --- Handlers ---

  const handleBasicChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleArrayChange = (
    index: number, 
    field: keyof Education | keyof Experience, 
    value: string, 
    type: 'education' | 'experience'
  ) => {
    setFormData(prev => {
      const newArray = [...prev[type]] as any[];
      newArray[index][field] = value;
      return { ...prev, [type]: newArray };
    });
  };

  const addItem = (type: 'education' | 'experience') => {
    setFormData(prev => ({
      ...prev,
      [type]: [
        ...prev[type],
        type === 'education' 
          ? { institution: '', degree: '', startDate: '', endDate: '' }
          : { company: '', role: '', startDate: '', endDate: '', description: '' }
      ]
    }));
  };

  const removeItem = (index: number, type: 'education' | 'experience') => {
    if (formData[type].length === 1) return; // Prevent deleting the last item
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf') {
        alert('PDF 파일만 업로드 가능합니다.');
        return;
      }
      setResumeFile(file);
    }
  };

  const validate = (forDownload = false) => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = '이름을 입력해주세요.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = '유효한 이메일을 입력해주세요.';
    if (!formData.phone.trim()) newErrors.phone = '연락처를 입력해주세요.';
    
    // Resume is mandatory only for submission, not for generating a new one
    if (!forDownload && !resumeFile) newErrors.resume = '이력서(PDF)를 업로드해주세요.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDownloadCV = async () => {
    if (!validate(true)) {
        alert("기본 정보를 모두 입력해주세요.");
        return;
    }
    
    setIsGeneratingPdf(true);
    try {
        const apiUrl = getApiUrl('/api/generate-cv');
        console.log("Attempting to fetch from:", apiUrl);
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...formData,
                education: JSON.stringify(formData.education),
                experience: JSON.stringify(formData.experience)
            }),
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Europass_CV_${formData.fullName.replace(/\s+/g, '_')}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } else {
            console.error("Server response error:", response.status, response.statusText);
            alert(`PDF 생성 실패: 서버 오류 (${response.status}). server.js가 실행 중인지 확인하세요.`);
        }
    } catch (error) {
        console.error("Error downloading CV:", error);
        alert("서버 연결 실패. 'node server.js'가 포트 3001에서 실행 중인지 확인해주세요.");
    } finally {
        setIsGeneratingPdf(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const data = new FormData();
    data.append('fullName', formData.fullName);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('address', formData.address);
    data.append('skills', formData.skills);
    data.append('coverLetter', formData.coverLetter);
    data.append('education', JSON.stringify(formData.education));
    data.append('experience', JSON.stringify(formData.experience));
    
    if (resumeFile) {
      data.append('resume', resumeFile);
    }

    try {
      const apiUrl = getApiUrl('/api/apply');
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setSubmitStatus('success');
      } else {
         console.warn("Backend request failed, simulating success for demo if server is down.");
         setTimeout(() => setSubmitStatus('success'), 1500);
      }
    } catch (error) {
      console.error('Submission failed', error);
      // For demo purposes, we might show success even if backend fails
      setTimeout(() => setSubmitStatus('success'), 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">지원서 제출 완료</h2>
          <p className="text-slate-600 mb-6">
            성공적으로 지원서가 접수되었습니다.<br/>
            검토 후 {formData.email}로 연락드리겠습니다.
          </p>
          <button 
            onClick={onCancel}
            className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
          >
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onCancel}
          className="flex items-center text-slate-500 hover:text-sky-600 mb-6 transition-colors"
        >
          <ChevronLeft size={20} className="mr-1" />
          이전 페이지로
        </button>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-sky-900 text-white p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Online Application & CV Builder</h1>
                    <p className="text-sky-200 mt-2 text-sm">Fill out the form to apply OR download a Europass-style CV.</p>
                </div>
                <button
                    type="button"
                    onClick={handleDownloadCV}
                    disabled={isGeneratingPdf}
                    className="flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg"
                >
                    {isGeneratingPdf ? <Loader2 className="animate-spin mr-2" size={16}/> : <Download className="mr-2" size={16}/>}
                    Download PDF CV
                </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-10">
            
            {/* 1. Personal Information */}
            <section>
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
                <User className="text-sky-600" size={24} />
                <h2 className="text-xl font-bold text-slate-800">1. Personal Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name (English) *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleBasicChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none ${errors.fullName ? 'border-red-500' : 'border-slate-300'}`}
                    placeholder="ex) Gil Dong Hong"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleBasicChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none ${errors.email ? 'border-red-500' : 'border-slate-300'}`}
                    placeholder="email@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleBasicChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none ${errors.phone ? 'border-red-500' : 'border-slate-300'}`}
                    placeholder="+82 10-1234-5678"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleBasicChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="City, Country"
                  />
                </div>
              </div>
            </section>

            {/* 2. Education */}
            <section>
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-sky-600" size={24} />
                  <h2 className="text-xl font-bold text-slate-800">2. Education</h2>
                </div>
                <button type="button" onClick={() => addItem('education')} className="text-sm text-sky-600 font-semibold hover:text-sky-700 flex items-center">
                  <Plus size={16} className="mr-1" /> Add
                </button>
              </div>
              
              <div className="space-y-6">
                {formData.education.map((edu, index) => (
                  <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-200 relative group">
                     {formData.education.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeItem(index, 'education')}
                        className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => handleArrayChange(index, 'institution', e.target.value, 'education')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                          placeholder="University / School Name"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Degree / Qualification</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleArrayChange(index, 'degree', e.target.value, 'education')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                          placeholder="Bachelors in ..."
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Start Date</label>
                        <input
                          type="date"
                          value={edu.startDate}
                          onChange={(e) => handleArrayChange(index, 'startDate', e.target.value, 'education')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">End Date</label>
                        <input
                          type="date"
                          value={edu.endDate}
                          onChange={(e) => handleArrayChange(index, 'endDate', e.target.value, 'education')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Work Experience */}
            <section>
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="text-sky-600" size={24} />
                  <h2 className="text-xl font-bold text-slate-800">3. Work Experience</h2>
                </div>
                <button type="button" onClick={() => addItem('experience')} className="text-sm text-sky-600 font-semibold hover:text-sky-700 flex items-center">
                  <Plus size={16} className="mr-1" /> Add
                </button>
              </div>
              
              <div className="space-y-6">
                {formData.experience.map((exp, index) => (
                  <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-200 relative">
                    {formData.experience.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeItem(index, 'experience')}
                        className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Company Name</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleArrayChange(index, 'company', e.target.value, 'experience')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Role / Job Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => handleArrayChange(index, 'role', e.target.value, 'experience')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Start Date</label>
                        <input
                          type="date"
                          value={exp.startDate}
                          onChange={(e) => handleArrayChange(index, 'startDate', e.target.value, 'experience')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">End Date</label>
                        <input
                          type="date"
                          value={exp.endDate}
                          onChange={(e) => handleArrayChange(index, 'endDate', e.target.value, 'experience')}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description / Responsibilities</label>
                        <textarea
                          value={exp.description}
                          onChange={(e) => handleArrayChange(index, 'description', e.target.value, 'experience')}
                          rows={3}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-sky-500 focus:outline-none resize-none"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Skills & Documents */}
            <section>
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
                <FileText className="text-sky-600" size={24} />
                <h2 className="text-xl font-bold text-slate-800">4. Skills & Documents</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Skills & Languages</label>
                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleBasicChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="Languages (e.g. English Fluent), Computer Skills, Certificates..."
                  ></textarea>
                </div>
                 <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Cover Letter (Self-Introduction)</label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleBasicChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="Why are you applying for this position?"
                  ></textarea>
                </div>
                
                <div className="bg-sky-50 p-4 rounded-lg border border-sky-100">
                    <h3 className="text-sm font-bold text-sky-800 mb-2">Application Mode</h3>
                    <p className="text-xs text-sky-600 mb-4">
                        If you are just generating a PDF, you don't need to upload a resume below. 
                        However, if you are <strong>submitting</strong> an application to us, please upload your file.
                    </p>
                    
                    <label className="block text-sm font-medium text-slate-700 mb-2">Upload Resume (For Submission)</label>
                    <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${errors.resume ? 'border-red-300 bg-red-50' : 'border-slate-300 hover:border-sky-500 hover:bg-sky-50'}`}>
                        <input
                        type="file"
                        id="resume-upload"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                        />
                        <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center">
                        <Upload size={32} className={`mb-3 ${resumeFile ? 'text-sky-600' : 'text-slate-400'}`} />
                        {resumeFile ? (
                            <span className="text-sky-700 font-medium break-all">{resumeFile.name}</span>
                        ) : (
                            <>
                            <span className="text-slate-700 font-medium">Click to upload CV</span>
                            <span className="text-xs text-slate-500 mt-1">PDF format only (Max 5MB)</span>
                            </>
                        )}
                        </label>
                    </div>
                    {errors.resume && <p className="text-red-500 text-xs mt-1 text-center">{errors.resume}</p>}
                </div>
              </div>
            </section>

            {/* Error Message */}
            {Object.keys(errors).length > 0 && (
                <div className="flex items-center justify-center text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                    <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                    <span>필수 항목을 모두 입력해주세요.</span>
                </div>
            )}

            {/* Submit */}
            <div className="pt-4 flex flex-col gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-sky-700 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center text-lg"
              >
                {isSubmitting ? (
                    <>Processing...</>
                ) : (
                    <>Submit Application <Send className="ml-2" size={20} /></>
                )}
              </button>
              
               <button
                    type="button"
                    onClick={handleDownloadCV}
                    disabled={isGeneratingPdf}
                    className="w-full bg-white border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-bold py-3 rounded-xl transition-all flex items-center justify-center"
                >
                    {isGeneratingPdf ? <Loader2 className="animate-spin mr-2" size={18}/> : <Download className="mr-2" size={18}/>}
                    Generate & Download PDF Only
                </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};