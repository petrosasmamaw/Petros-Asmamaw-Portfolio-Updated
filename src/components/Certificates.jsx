import React from 'react';
import { Download, ArrowUpRight, FileText, Award } from 'lucide-react';
import { CERTIFICATES } from '../constants.jsx';
import { SectionHeader, Reveal } from './ui.jsx';

function fileInfo(cert) {
  const fileUrl = cert.fileUrl || cert.image;
  const ext = fileUrl?.split('.').pop()?.split('?')[0] || 'png';
  const filename = `${cert.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`;
  return { fileUrl, filename };
}

export default function Certificates() {
  const [resume, ...certs] = CERTIFICATES;
  const r = fileInfo(resume);

  return (
    <section id="resume" className="section bg-surface-muted/60" aria-labelledby="resume-title">
      <div className="container-x">
        <SectionHeader
          id="resume-title"
          index="05"
          eyebrow="Credentials"
          title={
            <>
              Resume &amp; <em>certificates</em>.
            </>
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Resume — highlighted */}
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-panel text-panel-text">
              <a
                href={r.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group m-2 block aspect-[4/3] overflow-hidden rounded-xl bg-surface"
                aria-label="Open resume"
              >
                <img
                  src={resume.image}
                  alt="Preview of Petros Asmamaw's resume"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-panel-muted">
                  <FileText size={14} /> Resume · PDF
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight">{resume.title}</h3>
                <p className="mt-2 text-panel-muted">{resume.desc}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a href={r.fileUrl} download={r.filename} className="btn btn-accent">
                    <Download size={16} /> Download
                  </a>
                  <a href={r.fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-panel">
                    View <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Certificates */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            {certs.map((cert, i) => {
              const c = fileInfo(cert);
              return (
                <Reveal key={cert.title} delay={i * 0.06} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-2">
                    <a
                      href={c.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block aspect-[4/3] overflow-hidden rounded-xl bg-surface-muted"
                      aria-label={`Open ${cert.title}`}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-ink">
                        <Award size={14} /> Certificate
                      </p>
                      <h3 className="mt-2 font-serif text-2xl leading-tight text-ink">{cert.title}</h3>
                      <p className="mt-2 text-[0.9375rem] text-muted">{cert.desc}</p>
                      <div className="mt-auto flex gap-2 pt-5">
                        <a href={c.fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm flex-1">
                          View <ArrowUpRight size={16} />
                        </a>
                        <a href={c.fileUrl} download={c.filename} className="icon-btn" aria-label={`Download ${cert.title}`}>
                          <Download size={16} />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
