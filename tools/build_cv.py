"""Gera currículos ATS (PT-BR em A4 e EN-US em Letter) para Isabelly Swiecik."""
import sys
from reportlab.lib.pagesizes import A4, letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, KeepTogether
from reportlab.platypus.flowables import HRFlowable

INK = HexColor('#111111')
MUTED = HexColor('#444444')

name = ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=INK)
title = ParagraphStyle('title', fontName='Helvetica', fontSize=11, leading=14, textColor=MUTED, spaceBefore=2)
contact = ParagraphStyle('contact', fontName='Helvetica', fontSize=9.5, leading=13, textColor=INK, spaceBefore=4)
h = ParagraphStyle('h', fontName='Helvetica-Bold', fontSize=11, leading=14, textColor=INK, spaceBefore=7, spaceAfter=1)
body = ParagraphStyle('body', fontName='Helvetica', fontSize=10, leading=13.5, textColor=INK)
job = ParagraphStyle('job', fontName='Helvetica-Bold', fontSize=10.5, leading=13.5, textColor=INK, spaceBefore=4)
meta = ParagraphStyle('meta', fontName='Helvetica-Oblique', fontSize=9.5, leading=12.5, textColor=MUTED)
bullet = ParagraphStyle('bullet', parent=body, leftIndent=0)


def section(label):
    return [Paragraph(label.upper(), h), HRFlowable(width='100%', thickness=0.6, color=INK, spaceBefore=0, spaceAfter=4)]


def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, bullet), leftIndent=12, value='•') for t in items],
        bulletType='bullet', start='•', leftIndent=12, bulletFontSize=9, spaceBefore=2,
    )


def entry(heading, sub, items=None):
    block = [Paragraph(heading, job), Paragraph(sub, meta)]
    if items:
        block.append(bullets(items))
    return KeepTogether(block)


CONTACT = ('São Paulo, SP{br} · swiecik01@gmail.com · {pf}: isabellyswiecik.vercel.app<br/>'
           'linkedin.com/in/isabellyswiecik · github.com/isabellyvss')

DATA = {
    'pt': {
        'file': 'curriculo-isabelly-swiecik.pdf',
        'page': A4,
        'title': 'Analista de Implementação de Projetos | Integrações B2B e EDI | UX/UI',
        'contact': CONTACT.format(br='', pf='Portfólio'),
        'summary_h': 'Resumo profissional',
        'summary': ('Analista de Implementação de Projetos com mais de 3 anos de experiência em integrações B2B e EDI '
                    '(EDIFACT, ANSI X12 e RND/ANFAVEA) no setor automotivo. Trajetória construída no suporte técnico, '
                    'com atuação em projetos para clientes nos Estados Unidos, no México e na China. Experiência com '
                    'monitoramento de fluxos, especificações técnicas, documentação e hypercare, além de front-end em '
                    'React e design de interfaces (UX/UI).'),
        'exp_h': 'Experiência profissional',
        'jobs': [
            ('Analista de Implementação de Projetos', 'Sintel S.A. · São Paulo, SP · set/2026 – atual', [
                'Conduzo projetos de implementação de integrações EDI para clientes do setor automotivo.',
                'Entreguei a implementação de um cliente nos EUA; atuo em projeto para a China e já atendi o México.',
                'Conduzi a migração de rotas de comunicação para SFTP e o acompanhamento de hypercare após o go-live.',
                'Elaboro especificações EDI e layouts de etiquetas de embarque; criei e apresentei o Manual de Implementação de Labels Printing.',
            ]),
            ('Analista de Suporte Júnior', 'Sintel S.A. · São Paulo, SP · set/2024 – set/2026', [
                'Atendi de 20 a 30 chamados por dia de suporte técnico B2B, em português, inglês e espanhol.',
                'Monitorei integrações EDI e fluxos de dados B2B com Nagios.',
                'Reduzi o tempo de onboarding de novos parceiros de cerca de 1 mês para cerca de 2 semanas.',
            ]),
            ('Analista de Suporte Trainee e Estagiária (EDI)', 'Sintel S.A. · São Paulo, SP · ago/2023 – set/2024 (estágio até mar/2024)', []),
        ],
        'proj_h': 'Projetos',
        'projects': [
            ('EDI Inspector', 'edinspector.vercel.app',
             'Ferramenta web que separa, explica, valida e converte para JSON mensagens EDIFACT, X12 e RND. React.'),
            ('sessão.', 'sessao-alpha.vercel.app',
             'Conceito de redesign de app de streaming focado em reduzir o tempo de escolha. UX/UI, React e Vite.'),
            ('Muv', 'github.com/isabellyvss/muv',
             'Aplicação de planejamento de viagens com roteiros gerados por IA. Java e Spring Boot.'),
        ],
        'edu_h': 'Formação acadêmica',
        'edu': [
            ('Tecnólogo em Análise e Desenvolvimento de Sistemas', 'Cruzeiro do Sul Virtual · jan/2026 – jun/2027 (em andamento)'),
            ('Técnico em Logística', 'ETEC Lauro Gomes · jun/2021 – dez/2022'),
        ],
        'cert_h': 'Certificações e cursos',
        'certs': [
            'EF SET English Certificate, C1 Advanced (EF SET, 2026)',
            'Movetech – Magalu Cloud, 100h: uma das 30 mulheres selecionadas no Brasil (Magalu Cloud, 2026)',
            'Java Development e Python Development (FIAP, 2026) · DevOps, série de 5 cursos (UC Davis, 2026)',
        ],
        'skills_h': 'Competências',
        'skills': [
            '<b>Integrações e implementação:</b> EDIFACT, ANSI X12, RND/ANFAVEA, SFTP, ERPs, Nagios, especificação técnica, go-live, hypercare',
            '<b>Tecnologia:</b> Java, SQL, APIs REST, Git e GitHub, Linux, Docker, fundamentos de AWS',
            '<b>Front-end e UX/UI:</b> React, HTML, CSS, JavaScript, design de interfaces, prototipação',
        ],
        'lang_h': 'Idiomas',
        'langs': 'Português (nativo) · Inglês (avançado, C1) · Espanhol (intermediário)',
    },
    'en': {
        'file': 'resume-isabelly-swiecik.pdf',
        'page': letter,
        'title': 'Implementation Analyst | B2B and EDI Integrations | UX/UI',
        'contact': CONTACT.format(br='', pf='Portfolio').replace('São Paulo, SP', 'São Paulo, Brazil'),
        'summary_h': 'Summary',
        'summary': ('Implementation Analyst with 3+ years of experience in B2B and EDI integrations (EDIFACT, ANSI X12, '
                    'RND/ANFAVEA) in the automotive industry. Grew from technical support into implementation, delivering '
                    'projects for clients in the United States, Mexico and China. Skilled in data-flow monitoring, technical '
                    'specifications, documentation and hypercare, plus React front-end and UX/UI design.'),
        'exp_h': 'Experience',
        'jobs': [
            ('Implementation Analyst', 'Sintel S.A. · São Paulo, Brazil · Sep 2026 – Present', [
                'Lead EDI integration implementation projects for automotive industry clients.',
                'Delivered a U.S. client implementation; now on a China project, previously Mexico.',
                'Led the migration of communication routes to SFTP and the post go-live hypercare period.',
                'Write EDI specifications and shipping label layouts; authored and presented the Labels Printing Implementation Manual.',
            ]),
            ('Junior Technical Support Analyst', 'Sintel S.A. · São Paulo, Brazil · Sep 2024 – Sep 2026', [
                'Resolved 20–30 B2B support tickets daily in Portuguese, English and Spanish.',
                'Monitored EDI integrations and B2B data flows using Nagios.',
                'Cut new trading partner onboarding time from about one month to about two weeks.',
            ]),
            ('Technical Support Trainee and Intern (EDI)', 'Sintel S.A. · São Paulo, Brazil · Aug 2023 – Sep 2024 (internship until Mar 2024)', []),
        ],
        'proj_h': 'Projects',
        'projects': [
            ('EDI Inspector', 'edinspector.vercel.app',
             'Web tool that parses, validates and explains EDIFACT, X12 and RND messages. React.'),
            ('sessão.', 'sessao-alpha.vercel.app',
             'Streaming app redesign that cuts decision time. UX/UI, React.'),
            ('Muv', 'github.com/isabellyvss/muv',
             'Travel planning app with AI-generated itineraries. Java, Spring Boot.'),
        ],
        'edu_h': 'Education',
        'edu': [
            ('Associate Degree in Systems Analysis and Development', 'Cruzeiro do Sul Virtual University · Expected Jun 2027'),
            ('Technical Diploma in Logistics', 'ETEC Lauro Gomes · Dec 2022'),
        ],
        'cert_h': 'Certifications',
        'certs': [
            'EF SET English Certificate, C1 Advanced (EF SET, 2026)',
            'Movetech – Magalu Cloud, 100 hours; one of 30 women selected nationwide (Magalu Cloud, 2026)',
            'Java Development and Python Development (FIAP, 2026) · DevOps, 5-course series (UC Davis, 2026)',
        ],
        'skills_h': 'Skills',
        'skills': [
            '<b>Integrations &amp; implementation:</b> EDIFACT, ANSI X12, RND/ANFAVEA, SFTP, ERPs, Nagios, technical specs, go-live, hypercare',
            '<b>Technology:</b> Java, SQL, REST APIs, Git/GitHub, Linux, Docker, AWS fundamentals',
            '<b>Front-end &amp; UX/UI:</b> React, HTML, CSS, JavaScript, interface design, prototyping',
        ],
        'lang_h': 'Languages',
        'langs': 'Portuguese (native) · English (advanced, C1) · Spanish (intermediate)',
    },
}


import copy

UX = {
    'pt': {
        'file': 'curriculo-ux-isabelly-swiecik.pdf',
        'title': 'UX/UI Designer e Desenvolvedora Front-end | Experiência em sistemas B2B',
        'summary': ('Designer de interfaces e desenvolvedora front-end com mais de 3 anos de experiência em sistemas B2B e '
                    'integrações EDI no setor automotivo. Vivência direta com usuários no suporte técnico, onde entendi '
                    'onde as telas confundem e como os processos realmente funcionam. Desenho e construo interfaces em '
                    'React para tornar sistemas complexos claros, com foco em usabilidade e acessibilidade.'),
        'skills': [
            '<b>UX/UI:</b> design de interfaces, prototipação, arquitetura de informação, redução de carga cognitiva, acessibilidade',
            '<b>Front-end:</b> React, Vite, JavaScript, HTML, CSS, animações e microinterações, Git e GitHub',
            '<b>Domínio técnico:</b> integrações B2B e EDI (EDIFACT, X12, RND), ERPs, APIs REST, SQL, Java',
        ],
        'projects': [
            ('EDI Inspector', 'edinspector.vercel.app',
             'Transformei mensagens EDI ilegíveis em uma interface que separa, explica e valida cada segmento. Design e desenvolvimento em React.'),
            ('sessão.', 'sessao-alpha.vercel.app',
             'Conceito de redesign de streaming: troquei o catálogo infinito por uma sugestão com motivo, com base em sensação e tempo disponível. Protótipo funcional em React.'),
            ('Portfólio', 'github.com/isabellyvss/portfolio',
             'Site pessoal com narrativa de scroll, animações e acessibilidade (respeita redução de movimento). React.'),
        ],
    },
    'en': {
        'file': 'resume-ux-isabelly-swiecik.pdf',
        'title': 'UX/UI Designer and Front-end Developer | B2B Systems Background',
        'summary': ('UX/UI designer and front-end developer with 3+ years of experience in B2B systems and EDI integrations '
                    'in the automotive industry. Hands-on user contact in technical support taught me where interfaces '
                    'confuse people and how processes really work. I design and build React interfaces that make complex '
                    'systems clear, with a focus on usability and accessibility.'),
        'skills': [
            '<b>UX/UI:</b> interface design, prototyping, information architecture, cognitive load reduction, accessibility',
            '<b>Front-end:</b> React, Vite, JavaScript, HTML, CSS, motion and micro-interactions, Git/GitHub',
            '<b>Domain:</b> B2B and EDI integrations (EDIFACT, X12, RND), ERPs, REST APIs, SQL, Java',
        ],
        'projects': [
            ('EDI Inspector', 'edinspector.vercel.app',
             'Turned unreadable EDI messages into an interface that splits, explains and validates each segment. Designed and built in React.'),
            ('sessão.', 'sessao-alpha.vercel.app',
             'Streaming redesign concept that replaces endless browsing with one explained pick based on mood and time. Working React prototype.'),
            ('Portfolio', 'github.com/isabellyvss/portfolio',
             'Personal site with scroll storytelling, motion and accessibility (honors reduced motion). React.'),
        ],
    },
}


def build(lang, outdir, ux=False):
    d = DATA[lang]
    if ux:
        d = copy.deepcopy(d)
        d.update(UX[lang])
    doc = SimpleDocTemplate(
        f'{outdir}/{d["file"]}', pagesize=d['page'],
        leftMargin=0.7 * inch, rightMargin=0.7 * inch, topMargin=0.45 * inch, bottomMargin=0.45 * inch,
        title=f'Isabelly Swiecik — {"Currículo" if lang == "pt" else "Resume"}', author='Isabelly Swiecik',
        subject=d['title'],
    )
    s = [Paragraph('Isabelly Swiecik', name), Paragraph(d['title'], title), Paragraph(d['contact'], contact)]
    s += section(d['summary_h']) + [Paragraph(d['summary'], body)]
    s += section(d['skills_h']) + [Paragraph(x, ParagraphStyle('sk', parent=body, spaceAfter=1)) for x in d['skills']]
    s.append(Paragraph(f"<b>{d['lang_h']}:</b> {d['langs']}", body))
    def exp():
        out = section(d['exp_h'])
        for r, sub, items in d['jobs']:
            out.append(entry(r, sub, items))
        return out

    def proj():
        out = section(d['proj_h'])
        for t, url, desc in d['projects']:
            out.append(Paragraph(f'<b>{t}</b> ({url}): {desc}', ParagraphStyle('pd', parent=body, spaceAfter=3)))
        return out

    s += (proj() + exp()) if ux else (exp() + proj())
    s += section(d['edu_h'])
    for t, sub in d['edu']:
        s.append(Paragraph(f'<b>{t}</b> · {sub}', ParagraphStyle('ed', parent=body, spaceAfter=2)))
    s.append(KeepTogether(section(d['cert_h']) + [bullets(d['certs'])]))
    doc.build(s)


if __name__ == '__main__':
    out = sys.argv[1]
    for lang in ('pt', 'en'):
        build(lang, out)
        build(lang, out, ux=True)
