--
-- PostgreSQL database dump
--

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

-- Started on 2026-06-02 19:40:37

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 222 (class 1259 OID 16449)
-- Name: cars; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cars (
    id integer NOT NULL,
    name text NOT NULL,
    generation text,
    body text,
    engine text
);


ALTER TABLE public.cars OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16448)
-- Name: cars_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cars_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cars_id_seq OWNER TO postgres;

--
-- TOC entry 5000 (class 0 OID 0)
-- Dependencies: 221
-- Name: cars_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cars_id_seq OWNED BY public.cars.id;


--
-- TOC entry 220 (class 1259 OID 16423)
-- Name: parts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.parts (
    id integer NOT NULL,
    name character varying(255),
    oem character varying(100),
    link text
);


ALTER TABLE public.parts OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16422)
-- Name: parts_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.parts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.parts_id_seq OWNER TO postgres;

--
-- TOC entry 5001 (class 0 OID 0)
-- Dependencies: 219
-- Name: parts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.parts_id_seq OWNED BY public.parts.id;


--
-- TOC entry 225 (class 1259 OID 16481)
-- Name: swap_parts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.swap_parts (
    swap_id integer NOT NULL,
    part_id integer NOT NULL,
    quantity integer DEFAULT 1
);


ALTER TABLE public.swap_parts OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 16460)
-- Name: swaps; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.swaps (
    id integer NOT NULL,
    from_car_id integer,
    to_car_id integer,
    title character varying(255),
    slug character varying(255),
    category character varying(50),
    description text
);


ALTER TABLE public.swaps OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16459)
-- Name: swaps_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.swaps_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.swaps_id_seq OWNER TO postgres;

--
-- TOC entry 5002 (class 0 OID 0)
-- Dependencies: 223
-- Name: swaps_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.swaps_id_seq OWNED BY public.swaps.id;


--
-- TOC entry 4824 (class 2604 OID 16452)
-- Name: cars id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cars ALTER COLUMN id SET DEFAULT nextval('public.cars_id_seq'::regclass);


--
-- TOC entry 4823 (class 2604 OID 16426)
-- Name: parts id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.parts ALTER COLUMN id SET DEFAULT nextval('public.parts_id_seq'::regclass);


--
-- TOC entry 4825 (class 2604 OID 16463)
-- Name: swaps id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swaps ALTER COLUMN id SET DEFAULT nextval('public.swaps_id_seq'::regclass);


--
-- TOC entry 4991 (class 0 OID 16449)
-- Dependencies: 222
-- Data for Name: cars; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cars (id, name, generation, body, engine) FROM stdin;
1	Honda Civic De Luxe	1979-1982	3 Door Hatchback	1.3
2	Honda Civic Economy	1979-1982	3 Door Hatchback	1.3
3	Honda Civic	1983-1987	3 Door Hatchback	1.2 12v
4	Honda Civic	1983-1987	3 Door Hatchback	1.3 12v
5	Honda Civic	1983-1987	3 Door Hatchback	1.5 12v
6	Honda Civic	1983-1987	3 Door Hatchback	1.5i 12v GT
7	Honda Civic	1987-1992	3 Door Hatchback	1.3 DX
8	Honda Civic	1987-1992	3 Door Hatchback	1.4 GL/GLX
9	Honda Civic	1987-1992	3 Door Hatchback	1.5i GL/GLX
10	Honda Civic	1987-1992	3 Door Hatchback	1.6i DOHC
11	Honda Civic	1987-1992	3 Door Hatchback	1.6i SOHC
12	Honda Civic	1987-1992	3 Door Hatchback	 1.6i VTEC
13	Honda Civic	1992-1996	3 Door Hatchback	1.3 DX/LS
14	Honda Civic	1992-1996	3 Door Hatchback	1.5 DXI
15	Honda Civic	1992-1996	3 Door Hatchback	1.5 LSI
16	Honda Civic	1992-1996	3 Door Hatchback	1.5 VEI
17	Honda Civic	1992-1996	3 Door Hatchback	1.6 ESI
18	Honda Civic	1992-1996	3 Door Hatchback	1.6 VTI
19	Honda Civic	1996-1998	3 Door Hatchback	1.4i
20	Honda Civic	1996-1998	3 Door Hatchback	1.5i VTEC-E
21	Honda Civic	1996-1998	3 Door Hatchback	1.6 Type R (JDM)
22	Honda Civic	1996-1998	3 Door Hatchback	1.6 VTI
23	Honda Civic	1996-1998	3 Door Hatchback	1.6i ES
24	Honda Civic	1998-2001	3 Door Hatchback	1.4i
25	Honda Civic	1998-2001	3 Door Hatchback	1.5i VTEC-E
26	Honda Civic	1998-2001	3 Door Hatchback	1.6 Type R (JDM)
27	Honda Civic	1998-2001	3 Door Hatchback	1.6 VTI
28	Honda Civic	1998-2001	3 Door Hatchback	1.6i S/ES
29	Honda Civic	2001-2003	3 Door Hatchback	1.4i
30	Honda Civic	2001-2003	3 Door Hatchback	1.6i
31	Honda Civic	2001-2003	3 Door Hatchback	1.7 CTDi
32	Honda Civic	2001-2003	3 Door Hatchback	2.0 Type R
33	Honda Civic	2003-2005	3 Door Hatchback	1.4 SPORT
34	Honda Civic	2003-2005	3 Door Hatchback	1.4i
35	Honda Civic	2003-2005	3 Door Hatchback	1.6 SPORT
36	Honda Civic	2003-2005	3 Door Hatchback	1.6i
37	Honda Civic	2003-2005	3 Door Hatchback	1.7 CTDi
38	Honda Civic	2003-2005	3 Door Hatchback	1.7 SPORT
39	Honda Civic	2003-2005	3 Door Hatchback	2.0 Type R
40	Honda Civic	2007-2008	3 Door Hatchback	1.8i
41	Honda Civic	2007-2008	3 Door Hatchback	1.8i Type S
42	Honda Civic	2007-2008	3 Door Hatchback	2.0i Type R
43	Honda Civic	2007-2008	3 Door Hatchback	2.2i Type S
44	Honda Civic	2007-2008	3 Door Hatchback	2.2i-CTDi
45	Honda Civic	2008-2011	3 Door Hatchback	1.4i
46	Honda Civic	2008-2011	3 Door Hatchback	1.4i Type S
47	Honda Civic	2008-2011	3 Door Hatchback	1.8i
48	Honda Civic	2008-2011	3 Door Hatchback	1.8i Type S
49	Honda Civic	2008-2011	3 Door Hatchback	2.0i Type R
50	Honda Civic	2008-2011	3 Door Hatchback	2.2i Type S
51	Honda Civic	2008-2011	3 Door Hatchback	2.2 CTDi
52	Honda Civic	1987-1992	4 Door Sedan	1.4
53	Honda Civic	1987-1992	4 Door Sedan	1.5i
54	Honda Civic	1987-1992	4 Door Sedan	1.6i
55	Honda Civic	1992-1996	4 Door Sedan	1.5 DXI
56	Honda Civic	1992-1996	4 Door Sedan	1.5 LSI
57	Honda Civic	1992-1996	4 Door Sedan	1.5 VEI
58	Honda Civic	1992-1996	4 Door Sedan	1.6 ESI
59	Honda Civic	1992-1996	4 Door Sedan	1.6 VTI
60	Honda Civic	1996-1998	4 Door Sedan	1.4i
61	Honda Civic	1996-1998	4 Door Sedan	1.5i VTEC-E
62	Honda Civic	1996-1998	4 Door Sedan	1.6 VTI
63	Honda Civic	1998-2001	4 Door Sedan	1.4i
64	Honda Civic	1998-2001	4 Door Sedan	1.5i VTEC-E
65	Honda Civic	1998-2001	4 Door Sedan	1.6 VTI
66	Honda Civic	2001-2003	4 Door Sedan	1.7i
67	Honda Civic	2003-2005	4 Door Sedan	1.7i
68	Honda Civic	2003-2005	4 Door Sedan	IMA
69	Honda Civic	2006-2008	4 Door Sedan	1.3 DSi i-VTEC Hybrid
70	Honda Civic	2007-2010	4 Door Sedan	2.0i Type R (JDM)
71	Honda Civic	2008-2011	4 Door Sedan	1.3 DSi i-VTEC Hybrid
72	Honda Civic	2017-	4 Door Sedan	1.5 i-VTEC
73	Honda Civic	1979-1982	5 Door Hatchback	De Luxe
74	Honda Civic	1995-1997	5 Door Hatchback	1.4i
75	Honda Civic	1995-1997	5 Door Hatchback	1.5i VTEC-E
76	Honda Civic	1995-1997	5 Door Hatchback	1.6i LS
77	Honda Civic	1995-1997	5 Door Hatchback	1.6i SR VTEC
78	Honda Civic	1997-2001	5 Door Hatchback	1.4i
79	Honda Civic	1997-2001	5 Door Hatchback	1.5i VTEC-E
80	Honda Civic	1997-2001	5 Door Hatchback	1.6i LS
81	Honda Civic	1997-2001	5 Door Hatchback	1.8 VTI
82	Honda Civic	1997-2001	5 Door Hatchback	2.0i TD
83	Honda Civic	2001-2003	5 Door Hatchback	1.4i
84	Honda Civic	2001-2003	5 Door Hatchback	1.6i
85	Honda Civic	2001-2003	5 Door Hatchback	1.7 CTDi
86	Honda Civic	2003-2005	5 Door Hatchback	1.4i
87	Honda Civic	2003-2005	5 Door Hatchback	1.6i
88	Honda Civic	2003-2005	5 Door Hatchback	1.7 CTDi
89	Honda Civic	2003-2005	5 Door Hatchback	2.0i Sport
90	Honda Civic	2005-2008	5 Door Hatchback	1.4i
91	Honda Civic	2005-2008	5 Door Hatchback	1.8i
92	Honda Civic	2005-2008	5 Door Hatchback	2.2i-CTDi
93	Honda Civic	2008-2012	5 Door Hatchback	1.4i
94	Honda Civic	2008-2012	5 Door Hatchback	1.8i
95	Honda Civic	2008-2012	5 Door Hatchback	2.2i-CTDi
96	Honda Civic	2012-2015	5 Door Hatchback	1.4 i-VTEC S/COMFORT
97	Honda Civic	2012-2015	5 Door Hatchback	1.4 i-VTEC SPORT
98	Honda Civic	2012-2015	5 Door Hatchback	1.6 i-DTEC
99	Honda Civic	2012-2015	5 Door Hatchback	1.6 i-DTEC SPORT
100	Honda Civic	2012-2015	5 Door Hatchback	1.8 i-VTEC LIFESTYLE/EXECUTIVE
101	Honda Civic	2012-2015	5 Door Hatchback	1.8 i-VTEC S/COMFORT
102	Honda Civic	2012-2015	5 Door Hatchback	1.8 i-VTEC SPORT
103	Honda Civic	2012-2015	5 Door Hatchback	2.2 i-DTEC
104	Honda Civic	2012-2015	5 Door Hatchback	2.2 i-DTEC SPORT
105	Honda Civic	2015-2017	5 Door Hatchback	1.4i
106	Honda Civic	2015-2017	5 Door Hatchback	1.6 i-DTEC
107	Honda Civic	2015-2017	5 Door Hatchback	1.8i
108	Honda Civic	2015-2017	5 Door Hatchback	2.0i Type R
109	Honda Civic	2017-2022	5 Door Hatchback	1.0 i-VTEC
110	Honda Civic	2017-2022	5 Door Hatchback	1.5 i-VTEC
111	Honda Civic	2017-2022	5 Door Hatchback	1.6 i-DTEC
112	Honda Civic	2017-2022	5 Door Hatchback	2.0 i-VTEC Type R
113	Honda Civic	2022-	5 Door Hatchback	2.0i Type R
114	Honda Civic	2022-	5 Door Hatchback	e:HEV Advance
115	Honda Civic	2022-	5 Door Hatchback	e:HEV Elegance
116	Honda Civic	2022-	5 Door Hatchback	e:HEV Sport
117	Honda Civic	1998-2001	Aerodeck	1.4i S
118	Honda Civic	1998-2001	Aerodeck	1.5i VTEC-E
119	Honda Civic	1998-2001	Aerodeck	1.6i LS
120	Honda Civic	1998-2001	Aerodeck	1.8 VTI
121	Honda Civic	1998-2001	Aerodeck	2.0i TD
122	Honda Civic	1983-1987	CRX	1.5
123	Honda Civic	1983-1987	CRX	1.6i 16v
124	Honda Civic	1987-1992	CRX	1.4
125	Honda Civic	1987-1992	CRX	1.5i
126	Honda Civic	1987-1992	CRX	1.6i DOHC
127	Honda Civic	1987-1992	CRX	1.6i VTEC
128	Honda Civic	1983-1987	Shuttle	1.5
129	Honda Civic	1983-1987	Shuttle	1.5 4WD
130	Honda Civic	1987-1995	Shuttle	1.4
131	Honda Civic	1987-1995	Shuttle	1.5i
132	Honda Civic	1987-1995	Shuttle	1.6i 4WD
133	Honda Civic	2014-2015	Tourer	1.6 i-DTEC
134	Honda Civic	2014-2015	Tourer	1.8 i-VTEC
135	Honda Civic	2015-2017	Tourer	1.6 i-DTEC
136	Honda Civic	2015-2017	Tourer	1.8 i-VTEC
137	Honda Civic	1979-1983	Wagon	1.3
\.


--
-- TOC entry 4989 (class 0 OID 16423)
-- Dependencies: 220
-- Data for Name: parts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.parts (id, name, oem, link) FROM stdin;
1	EK4 Front Left Caliper	45019-S04-000	\N
2	EK4 Front Right Caliper	45018-S04-000	\N
3	262mm Front Brake Disc	45251-SCC-901	\N
4	Front Brake Pads	45022-SAA-E51	\N
\.


--
-- TOC entry 4994 (class 0 OID 16481)
-- Dependencies: 225
-- Data for Name: swap_parts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.swap_parts (swap_id, part_id, quantity) FROM stdin;
1	1	1
1	2	1
1	3	2
1	4	2
\.


--
-- TOC entry 4993 (class 0 OID 16460)
-- Dependencies: 224
-- Data for Name: swaps; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.swaps (id, from_car_id, to_car_id, title, slug, category, description) FROM stdin;
1	19	22	EJ9 to EK4 Front Brake Swap	ej9-to-ek4-front-brake-swap	brakes	Upgrade front brakes from EJ9 242mm setup to EK4 262mm setup
\.


--
-- TOC entry 5003 (class 0 OID 0)
-- Dependencies: 221
-- Name: cars_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cars_id_seq', 137, true);


--
-- TOC entry 5004 (class 0 OID 0)
-- Dependencies: 219
-- Name: parts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.parts_id_seq', 4, true);


--
-- TOC entry 5005 (class 0 OID 0)
-- Dependencies: 223
-- Name: swaps_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.swaps_id_seq', 1, true);


--
-- TOC entry 4830 (class 2606 OID 16458)
-- Name: cars cars_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cars
    ADD CONSTRAINT cars_pkey PRIMARY KEY (id);


--
-- TOC entry 4828 (class 2606 OID 16431)
-- Name: parts parts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.parts
    ADD CONSTRAINT parts_pkey PRIMARY KEY (id);


--
-- TOC entry 4836 (class 2606 OID 16488)
-- Name: swap_parts swap_parts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swap_parts
    ADD CONSTRAINT swap_parts_pkey PRIMARY KEY (swap_id, part_id);


--
-- TOC entry 4832 (class 2606 OID 16468)
-- Name: swaps swaps_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swaps
    ADD CONSTRAINT swaps_pkey PRIMARY KEY (id);


--
-- TOC entry 4834 (class 2606 OID 16470)
-- Name: swaps swaps_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swaps
    ADD CONSTRAINT swaps_slug_key UNIQUE (slug);


--
-- TOC entry 4839 (class 2606 OID 16494)
-- Name: swap_parts swap_parts_part_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swap_parts
    ADD CONSTRAINT swap_parts_part_id_fkey FOREIGN KEY (part_id) REFERENCES public.parts(id);


--
-- TOC entry 4840 (class 2606 OID 16489)
-- Name: swap_parts swap_parts_swap_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swap_parts
    ADD CONSTRAINT swap_parts_swap_id_fkey FOREIGN KEY (swap_id) REFERENCES public.swaps(id);


--
-- TOC entry 4837 (class 2606 OID 16471)
-- Name: swaps swaps_from_car_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swaps
    ADD CONSTRAINT swaps_from_car_id_fkey FOREIGN KEY (from_car_id) REFERENCES public.cars(id);


--
-- TOC entry 4838 (class 2606 OID 16476)
-- Name: swaps swaps_to_car_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swaps
    ADD CONSTRAINT swaps_to_car_id_fkey FOREIGN KEY (to_car_id) REFERENCES public.cars(id);


-- Completed on 2026-06-02 19:40:37

--
-- PostgreSQL database dump complete
--

\unrestrict CdVvKOx4LdGuxS5rxgB5VJIxiE39jqBTl12RktEJJf6oU5JRqJYMPQdyjzTdOn1

