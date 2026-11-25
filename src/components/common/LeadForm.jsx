import ProjectEnquiryForm from '../forms/ProjectEnquiryForm.jsx'
import FreeAuditForm from '../forms/FreeAuditForm.jsx'

/**
 * Universal LeadForm component.
 * Supports mode="enquiry" (default for service/custom development)
 * or mode="audit" (for free technical website audit requests).
 */
export default function LeadForm({ mode = 'enquiry', defaultService = '', darkMode = false }) {
  if (mode === 'audit') {
    return <FreeAuditForm darkMode={darkMode} />
  }

  return <ProjectEnquiryForm defaultService={defaultService} darkMode={darkMode} />
}
