export default async function submitApplication(data) {
  const subject = encodeURIComponent(`Volunteer Application — ${data.fullName}`);
  const body = encodeURIComponent(
    `Full Name: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone}\nDistrict: ${data.district}\nSkills: ${data.skill}\n\nMessage:\n${data.message || '(none)'}`
  );
  window.location.href = `mailto:blueskyrescuenepal26@gmail.com?subject=${subject}&body=${body}`;
}
