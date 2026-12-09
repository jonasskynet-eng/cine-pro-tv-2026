# Relatório Completo de Auditoria de Canais — CinePro TV 2026

- **Data da Auditoria:** `09/12/2026 11:15:04`
- **Trace ID (`audit_logs` no D1):** `audit_78958c7f3a19`
- **Entradas Brutas Varridas:** `20687`
- **URLs Únicas Testadas Ao Vivo na Rede:** `3693`
- **Canais Ativos Aprovados (`is_active = 1` no D1):** **`1452`** (zero duplicados, zero links mortos)
- **Canais Recuperados/Substituídos por Link Alternativo:** `55`
- **Entradas Removidas (Mortas, Cópias ou Bloqueadas):** `6913`
- **Status Espelhamento MongoDB Atlas:** `pendente_secret_local (dump mongo_channels_clean.json gerado + GitHub Action sync_mongo_d1.yml pronto)`
- **Teste Disparo Remoto QR Code (`controle.html` -> `tv_player_es5.html`):** `APROVADO` (Sala `QR6CEF` -> `Globoplay Novelas - Nacional (BR)` / `ch_4018874629`)

---

## 1. Contagem Oficial por Categoria (8 Categorias Padronizadas)

| Categoria | Canais Ativos |
| :--- | :---: |
| **Canal Aberto** | 347 |
| **Infantil** | 81 |
| **Noticiário** | 72 |
| **Esporte** | 56 |
| **Filmes** | 202 |
| **Música** | 100 |
| **Rádio** | 59 |
| **Variedades** | 535 |
| **TOTAL ATIVO** | **1452** |

---

## 2. Lista Completa de Canais Ativos (1452 Canais)

| # | UID | Nome Padronizado | Categoria | Localidade | Tipo | Reserva |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 1 | `ch_4018874629` | Globoplay Novelas - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 2 | `ch_cd3e2a5edc` | SBT - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 3 | `ch_b62b87d702` | SBT Interior - Araçatuba (SP) | Canal Aberto | Araçatuba (SP) | `tv` | - |
| 4 | `ch_d7e2149922` | Record Juara - Juara (MT) | Canal Aberto | Juara (MT) | `tv` | Sim |
| 5 | `ch_83eea11fc4` | RECORD - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 6 | `ch_2563f3a6ce` | Record Conquista - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 7 | `ch_f118dd20e4` | Record - Rio de Janeiro (RJ) | Canal Aberto | Rio de Janeiro (RJ) | `tv` | - |
| 8 | `ch_2a638a2488` | Record Interior - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | - |
| 9 | `ch_9a03eec919` | Band - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 10 | `ch_4668c3c760` | Band - Rio de Janeiro (RJ) | Canal Aberto | Rio de Janeiro (RJ) | `tv` | - |
| 11 | `ch_c3c02032f0` | RedeTV! - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 12 | `ch_58ec428abc` | RedeTV! Parana - Paraná (PR) | Canal Aberto | Paraná (PR) | `tv` | - |
| 13 | `ch_615566c483` | TV Cultura - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | Sim |
| 14 | `ch_7c47149fd2` | TV Cultura / Catve - Cascavel (PR) | Canal Aberto | Cascavel (PR) | `tv` | - |
| 15 | `ch_c88b558e30` | TV Cultura PR - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | - |
| 16 | `ch_f6fb0f8b8d` | TV Cultura SP (Servidor 186) - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | - |
| 17 | `ch_b0c47ba51f` | TV Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 18 | `ch_701494b2d6` | TV Gazeta - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | Sim |
| 19 | `ch_1307f60ec5` | TV Aparecida - Aparecida (SP) | Canal Aberto | Aparecida (SP) | `tv` | Sim |
| 20 | `ch_4a09ec2d84` | TV Aparecida - PUC TV Goiás - Aparecida (SP) | Canal Aberto | Aparecida (SP) | `tv` | - |
| 21 | `ch_8d1370a398` | Rede Vida - São José do Rio Preto (SP) | Canal Aberto | São José do Rio Preto (SP) | `tv` | Sim |
| 22 | `ch_e717aaab6a` | Canção Nova - Cachoeira Paulista (SP) | Canal Aberto | Cachoeira Paulista (SP) | `tv` | - |
| 23 | `ch_554049dc8f` | TV Câmara Brasil - Brasília (DF) | Canal Aberto | Brasília (DF) | `tv` | - |
| 24 | `ch_3fde24b804` | TV Senado - Brasília (DF) | Canal Aberto | Brasília (DF) | `tv` | - |
| 25 | `ch_404ddedb5a` | A Escrava_Isaura - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 26 | `ch_1a5c16a9d7` | Adesso TV - Garibaldi (RS) | Canal Aberto | Garibaldi (RS) | `tv` | - |
| 27 | `ch_3b2fbba1de` | Al Wousta - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 28 | `ch_0d4d0bcdd0` | Amazon Sat - Manaus (AM) | Canal Aberto | Manaus (AM) | `tv` | - |
| 29 | `ch_252779ffee` | Angel TV Portuguese - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 30 | `ch_9b7596f64e` | Araruna TV - Araruna (PB) | Canal Aberto | Araruna (PB) | `tv` | - |
| 31 | `ch_79a45dad7a` | Assim é Portugal - Portugal (PT) | Canal Aberto | Portugal (PT) | `tv` | - |
| 32 | `ch_0e28dbdb19` | Azteca Internacional - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 33 | `ch_f0f5a33510` | Bjgtjme Películas Gratis - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 34 | `ch_db793dfecc` | Blitstv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 35 | `ch_3e71b94222` | CNB American - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 36 | `ch_92df62d657` | COM Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 37 | `ch_da97419901` | Canal 4 Mancha Centro - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 38 | `ch_729a7a3d8a` | Canal FDR - Fortaleza (CE) | Canal Aberto | Fortaleza (CE) | `tv` | - |
| 39 | `ch_ed76ca4e03` | Canal Málaga - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 40 | `ch_d69ab1feee` | Canal Parlamento - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 41 | `ch_450e429359` | Canal San Roque - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 42 | `ch_a2b0465645` | Canal Sur 2 Accesible - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 43 | `ch_1fb3ad9548` | Clic - TV Azteca - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 44 | `ch_1d1616885b` | Conecta Mais TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 45 | `ch_ceee457cd4` | Conexao TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 46 | `ch_95266f5bb9` | Cultura 24 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 47 | `ch_670cc2bfe9` | ENT Classic - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 48 | `ch_135acc813d` | ENT Extreme - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 49 | `ch_d50da9d961` | Elemental Channel - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 50 | `ch_39eb4c279a` | Fala Litoral - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 51 | `ch_18105f70e7` | Ge TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 52 | `ch_55ab6c0b76` | Justicia TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 53 | `ch_b66d7aafeb` | LAS ESTRELLAS (MX) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 54 | `ch_6d3d936029` | Latino Classic TV - Portugal (PT) | Canal Aberto | Portugal (PT) | `tv` | - |
| 55 | `ch_f8d7c3165a` | Mr. Bean - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 56 | `ch_05c8fd6792` | NTV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 57 | `ch_fde7c8914a` | O Dia TV - Teresina (PI) | Canal Aberto | Teresina (PI) | `tv` | - |
| 58 | `ch_7af7f2e0ff` | ON TV Portugal - Portugal (PT) | Canal Aberto | Portugal (PT) | `tv` | - |
| 59 | `ch_be7bed3ed4` | ONCE.3 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 60 | `ch_ab896a0e8f` | Plena TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 61 | `ch_0fffcd55c1` | Porto Canal - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 62 | `ch_3d2f79a74a` | RT en Español - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 63 | `ch_762c74a63d` | Receita Fast - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 64 | `ch_67a51a3dc1` | Rede Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 65 | `ch_4194f23f34` | Rede Mais Família - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 66 | `ch_20e99a2d88` | Rede Minas - Belo Horizonte (MG) | Canal Aberto | Belo Horizonte (MG) | `tv` | - |
| 67 | `ch_3b27053b76` | Rede SPTV Brasil - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | - |
| 68 | `ch_642789cc94` | Rede UTV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 69 | `ch_4f6424858c` | SEÑAL COLOMBIA - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 70 | `ch_d4fa7a2acc` | SOU TV Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 71 | `ch_b9abca822d` | Super Marajoara - Belém (PA) | Canal Aberto | Belém (PA) | `tv` | - |
| 72 | `ch_2deeec559d` | TV A Crítica - Manaus (AM) | Canal Aberto | Manaus (AM) | `tv` | - |
| 73 | `ch_f8399250df` | TV Aldeia Acre - Rio Branco (AC) | Canal Aberto | Rio Branco (AC) | `tv` | - |
| 74 | `ch_78e52265dc` | TV Aliança Catarinense - Santa Catarina (SC) | Canal Aberto | Santa Catarina (SC) | `tv` | - |
| 75 | `ch_1738d09d44` | TV Alternativa Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 76 | `ch_c19f380055` | TV Arapuan - João Pessoa (PB) | Canal Aberto | João Pessoa (PB) | `tv` | - |
| 77 | `ch_5eba3426e2` | TV Candidés - Divinópolis (MG) | Canal Aberto | Divinópolis (MG) | `tv` | - |
| 78 | `ch_97950a83d6` | TV Cidade Verde Cuiaba - Cuiabá (MT) | Canal Aberto | Cuiabá (MT) | `tv` | - |
| 79 | `ch_aeab1c844d` | TV Curuçá Brasil - São Paulo (SP) | Canal Aberto | São Paulo (SP) | `tv` | - |
| 80 | `ch_9ff878e567` | TV Difusão - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 81 | `ch_1f13769e51` | TV Galega - Blumenau (SC) | Canal Aberto | Blumenau (SC) | `tv` | Sim |
| 82 | `ch_70b573c846` | TV Guarapari - Guarapari (ES) | Canal Aberto | Guarapari (ES) | `tv` | - |
| 83 | `ch_d9a7f4f841` | TV Igreja Mundial do Poder de Deus - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 84 | `ch_ab0a36e4d9` | TV Life America - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 85 | `ch_505174bbed` | TV Litoral - Natal (RN) | Canal Aberto | Natal (RN) | `tv` | - |
| 86 | `ch_91517d108d` | TV MAX Rio - Rio de Janeiro (RJ) | Canal Aberto | Rio de Janeiro (RJ) | `tv` | - |
| 87 | `ch_0cd9bd19b8` | TV Mais Maricá - Maricá (RJ) | Canal Aberto | Maricá (RJ) | `tv` | - |
| 88 | `ch_898a5d56f7` | TV Marchetti - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 89 | `ch_14197adf7a` | TV Paraná Turismo - Curitiba (PR) | Canal Aberto | Curitiba (PR) | `tv` | - |
| 90 | `ch_0a442d205c` | TV Petrópolis - Petrópolis (RJ) | Canal Aberto | Petrópolis (RJ) | `tv` | - |
| 91 | `ch_4933268ea6` | TV SEPIOL - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 92 | `ch_cbd05030d5` | TV Show Fortaleza - Fortaleza (CE) | Canal Aberto | Fortaleza (CE) | `tv` | - |
| 93 | `ch_069712671c` | TV UFOP - Ouro Preto (MG) | Canal Aberto | Ouro Preto (MG) | `tv` | - |
| 94 | `ch_4d150eebe3` | TVCOM Maceió Alagoas - Maceió (AL) | Canal Aberto | Maceió (AL) | `tv` | - |
| 95 | `ch_c8b65f274d` | TVLatinaSat Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 96 | `ch_a28a0dbe01` | TVM Pará - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 97 | `ch_178fada31a` | TVNBN - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 98 | `ch_4f61dd079b` | Terra Viva - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 99 | `ch_d6eae9828d` | Top Mix TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 100 | `ch_a5274099ab` | Tv Adorando Jesus - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 101 | `ch_9ec147cf5d` | Weather Spy - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 102 | `ch_f258c6f68e` | Yeeaah - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 103 | `ch_ce55ed2277` | Akakū TV 1 - Havaí - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 104 | `ch_85e27faa42` | Akakū TV 2 - Havaí - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 105 | `ch_873c1555ea` | Akakū TV 3 - Havaí - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 106 | `ch_4a464982ff` | Altyn Asyr TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 107 | `ch_72ae0304f3` | BX1 / Bélgica / 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 108 | `ch_a65e2a0275` | CANAL 45 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 109 | `ch_9180b48ca3` | CGtv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 110 | `ch_a226634123` | Camp Spoopy - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 111 | `ch_4f8d3d31b4` | Canal 38 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 112 | `ch_d1aa624177` | Canale 21 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 113 | `ch_c629b1513b` | Canale 21 Extra - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 114 | `ch_347fc094ff` | Catve2 - Cascavel (PR) | Canal Aberto | Cascavel (PR) | `tv` | - |
| 115 | `ch_617adeda5e` | Chroma TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 116 | `ch_bbd2cd8566` | CourtTV USA EN - Internacional | Canal Aberto | Internacional | `tv` | - |
| 117 | `ch_1208556855` | DEMANDAFRICA - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 118 | `ch_4662d5435a` | Das Erste - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 119 | `ch_c412fd5c91` | Di TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 120 | `ch_d422a66c5c` | Distrito TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 121 | `ch_369acd8c72` | Duck Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 122 | `ch_c841616d37` | EITB BASQUE Web - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 123 | `ch_3de58250fe` | ENT Channel - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 124 | `ch_0f37197f8b` | ENT Family - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 125 | `ch_ef0ffa5a28` | ENT Life - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 126 | `ch_7074815938` | ETB1 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 127 | `ch_2723e2c801` | ETB2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 128 | `ch_56cdcb7f17` | EUTV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 129 | `ch_3486f1438b` | EXTRMA TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 130 | `ch_f142504111` | ElyTV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 131 | `ch_8b8dbe56c5` | Entella Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 132 | `ch_206dea2476` | Expressen TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 133 | `ch_87013ec224` | Fail Army - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 134 | `ch_168456b838` | GRJNGO - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 135 | `ch_0802d9bb82` | Galxy TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 136 | `ch_638562e1c4` | Giallo - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 137 | `ch_aba05fa1ca` | HSE - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 138 | `ch_dd23dd0f74` | HSE Extra - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 139 | `ch_f6b9302dbe` | HSE Trend - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 140 | `ch_4962813b9e` | Hamaika TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 141 | `ch_187c3ac437` | IHOP - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 142 | `ch_f6954ea6c0` | Juwelo - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 143 | `ch_0c18eea0fd` | LAMIL35 TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 144 | `ch_f9af1eb5ba` | Lab Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 145 | `ch_54e53c7445` | Law & Crime - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 146 | `ch_9d97507ca3` | MTA2 Europe - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 147 | `ch_2b32ea5d5f` | Miami TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 148 | `ch_f58ac15fc6` | Moconomy - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 149 | `ch_f1f8c01fcd` | More U - Local Now - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 150 | `ch_430b0230ec` | More U - Plex - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 151 | `ch_22aa168ae6` | Mukbang - Coreia do Sul - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 152 | `ch_e748bfa585` | Mukbang / Coreia do Sul 3 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 153 | `ch_4fef0479eb` | Mukbang / Coreia do Sul 4 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 154 | `ch_f6e26d93a8` | NDR Niedersachsen Alemania DE - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 155 | `ch_021804b9db` | NW Magazine - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 156 | `ch_66a09644da` | NW Muzik - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 157 | `ch_5c40c2731f` | NW TV 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 158 | `ch_f8f1988851` | NW Transnat - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 159 | `ch_4aab9311a7` | New K-ID 2 - legenda em inglês - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 160 | `ch_1077b5181d` | Nove - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 161 | `ch_44db295e3e` | Nuvola Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 162 | `ch_1fd9c4d70d` | OAN Plus - TCL - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 163 | `ch_7f1153c46f` | ONU Web TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 164 | `ch_5b33c26074` | Om Nom Stories - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 165 | `ch_b18bbf9637` | Omroep Flevoland Ⓢ - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 166 | `ch_6e629b6e89` | Omroep Gelderland - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 167 | `ch_be2de8e5ee` | Omroep West - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 168 | `ch_eb3616c0b6` | Omroep Zeeland - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 169 | `ch_678e869bc2` | Onda Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 170 | `ch_695cbde928` | Oromar Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 171 | `ch_9d36b5ffbd` | Petlovers TV Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 172 | `ch_15314a71eb` | QVC - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 173 | `ch_37db1cb8de` | RBATV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 174 | `ch_75b5a69098` | RDS Social TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 175 | `ch_c3b36b995a` | RMC 101 TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 176 | `ch_4f0d7e0770` | RTP 1 - Portugal (PT) | Canal Aberto | Portugal (PT) | `tv` | - |
| 177 | `ch_226c0237c2` | RTP Mundo - Portugal (PT) | Canal Aberto | Portugal (PT) | `tv` | - |
| 178 | `ch_27b4b88ede` | RTV Oost - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 179 | `ch_3cfa7ee733` | RTV Rijnmond - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 180 | `ch_d44cd2d86f` | RUN TIME ACCION - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 181 | `ch_a0f921d1a6` | Rai 1 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 182 | `ch_e809c3d4b7` | Rai 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 183 | `ch_a45ac35321` | Rai 3 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 184 | `ch_6d424dcf9c` | Rai Storia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 185 | `ch_bf8fe50950` | Real Time - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 186 | `ch_5db7b6f28c` | Rede Século 21 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 187 | `ch_a5c294f219` | Reis - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 188 | `ch_8cd181d792` | Revry - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 189 | `ch_44cc1c9461` | Right Now TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 190 | `ch_39d6d2e91c` | Rttr - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 191 | `ch_7e05e0ae24` | RÚV Islandia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 192 | `ch_03935603c5` | SBN TV Global - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 193 | `ch_596b137995` | SR Fernsehen - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 194 | `ch_e5d1a7477c` | Senato TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 195 | `ch_3b6a817621` | So Yummy! - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 196 | `ch_6085946128` | Super Simple Songs - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 197 | `ch_b6ba3f911d` | TELEMUNDO - Paraná (PR) | Canal Aberto | Paraná (PR) | `tv` | Sim |
| 198 | `ch_66f1cf3386` | TGCOM 24 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 199 | `ch_644fa30bb2` | TJC - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 200 | `ch_3827eca288` | TV BRICS Portuguese - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 201 | `ch_f932bcad4c` | TV Comunitaria - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 202 | `ch_09f0bf3adf` | TV Manancial - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 203 | `ch_90a30449e7` | TV Maná Brasil - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 204 | `ch_3a2c4f9de6` | TV Padre Cícero - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 205 | `ch_bd46550a58` | TV Passo Fundo - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 206 | `ch_2d54005e8d` | TV Terceiro Anjo - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 207 | `ch_166458be4c` | TV Vila Real - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 208 | `ch_961beacfde` | TeleMantova - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 209 | `ch_a1866d0791` | Telecolor - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 210 | `ch_100986ed2a` | Telelaser - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 211 | `ch_5eb38aaf48` | The Pet Collective - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 212 | `ch_9364d44613` | Timeline - Reino Unido - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 213 | `ch_b2aee735c5` | Tv Qui Modena - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 214 | `ch_dccf7cf304` | Video Regione Sicilia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 215 | `ch_0bce9b3c85` | WDR Fernsehen - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 216 | `ch_7afac10aba` | YG TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 217 | `ch_819a878113` | YG TV 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 218 | `ch_6353984442` | YG TV 4 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 219 | `ch_cf52f369e4` | Yahoo! Finance - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 220 | `ch_b030b8d1b2` | Zoo Moo - TG - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 221 | `ch_9736e2741e` | Zoo Moo / TG 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 222 | `ch_d544862068` | hr-fernsehen - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 223 | `ch_4b9c07a7fd` | tagesschau24 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 224 | `ch_56d6bedff0` | 🇧🇪 BÉLGICA - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 225 | `ch_b76d3f34bc` | &TV International - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 226 | `ch_338e2da49d` | 12 Tv Parma - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 227 | `ch_2126c02f91` | 30aTV Channel 8 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 228 | `ch_54b200da49` | 30aTV / EUA 2 - Internacional | Canal Aberto | Internacional | `tv` | - |
| 229 | `ch_9af840ad1f` | ABC WESTABC NY WABC-TV 7.1ABC San Diego Web - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 230 | `ch_a0305c6d7f` | ABTV Bariloche - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 231 | `ch_22c90470c7` | AUS ABC TV Plus - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 232 | `ch_5ba7211f18` | AUS ABC TV QLD - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 233 | `ch_71d0376888` | Afroland TV ~ link 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 234 | `ch_473ff5192f` | Arirang World TV - inglês e coreano - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 235 | `ch_6d112317b4` | Catve Master TV - Cascavel (PR) | Canal Aberto | Cascavel (PR) | `tv` | - |
| 236 | `ch_9b6118bdfd` | Colosal TV - Costa Rica - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 237 | `ch_a813ea123e` | Donna TV Ⓢ - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 238 | `ch_0643ab6211` | Dungeon TV / Galxy TV 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 239 | `ch_dfe49143d6` | Dungeon TV / Galxy TV 3 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 240 | `ch_fd76090362` | Dungeon TV / Galxy TV 4 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 241 | `ch_3da6e3244f` | Elive TV Brescia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 242 | `ch_977be9ed61` | Erz-TV Stollberg - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 243 | `ch_9d400a4d09` | Esperia TV Calabria - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 244 | `ch_c36021a9bc` | HGTV – Home & Garden Tv - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 245 | `ch_61964d0d3c` | Icaro TV Rimini - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 246 | `ch_7e1f89a140` | Lider TV (Peru) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 247 | `ch_28f03f67ac` | Mary Tv Medjugorje - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 248 | `ch_96d492fb13` | New Delhi TV 24x7 India EN - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 249 | `ch_02726c3964` | Niederbayern TV Deggendorf & Straubing - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 250 | `ch_4b4fa834a7` | Niederbayern TV Landshut - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 251 | `ch_a4449a72cd` | Niederbayern TV Passau - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 252 | `ch_a4f211000c` | Nueve TV San Luís Potosí - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 253 | `ch_6f262dd94f` | Onda TV Sicilia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 254 | `ch_0567c285c7` | Orler TV Favaro Veneto - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 255 | `ch_b8dcc5f973` | Outside TV / EUA 2 - Internacional | Canal Aberto | Internacional | `tv` | - |
| 256 | `ch_35b7d087c0` | RBA TV / Rio do Sul - Santa Catarina (SC) | Canal Aberto | Santa Catarina (SC) | `tv` | - |
| 257 | `ch_5ed841d552` | REDE SECULO 21 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 258 | `ch_7e5d9bee04` | RTV Diocesana Toledo España - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 259 | `ch_f8285bbcd7` | RTV Drenthe - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 260 | `ch_64a52bc077` | RTV Noord - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 261 | `ch_c3cdb60e3c` | RTV Vida España - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 262 | `ch_d64b692ce5` | Rtv 38 Toscana - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 263 | `ch_a8716ff11c` | Slopes / Galxy TV 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 264 | `ch_9ecaa7a326` | Slopes / Galxy TV 3 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 265 | `ch_c35e513512` | SolTV (Peru) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 266 | `ch_5768b3c8df` | TV BRICS - legenda em inglês - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 267 | `ch_84fe37a881` | TV Kidmais - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 268 | `ch_a6fd7c71f9` | TV Lobo Durango - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 269 | `ch_3c29e30005` | TV Mainfranken - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 270 | `ch_6f3008c941` | TV Mana 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 271 | `ch_a05e1aa4cf` | TV Mana Mocambique - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 272 | `ch_b4eaad874a` | TV Mar La Paz - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 273 | `ch_cf8bea1672` | TV Metropole - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 274 | `ch_71448fda4a` | TV Mexiquense Web - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 275 | `ch_0c79b1145c` | TV Oberfranken - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 276 | `ch_b5361834c6` | TV UNAM - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 277 | `ch_ad526c5260` | TVE Star - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 278 | `ch_bfbc2201f0` | Ultra TV Puebla - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 279 | `ch_3243931891` | XFC TV - Distro TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 280 | `ch_305b0e3c0e` | XFC TV / Distro TV / link 2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 281 | `ch_d687edd5ad` | AgroCanal - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 282 | `ch_8576250c51` | AgroMais - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 283 | `ch_80b7c6a322` | Canal Futura (Grupo Globo Fibra) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 284 | `ch_8fb0083dcf` | Canal Rural - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 285 | `ch_7557598f52` | Canal do Boi - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 286 | `ch_d9a8f90c98` | Nova Era TV - Santa Catarina (SC) | Canal Aberto | Santa Catarina (SC) | `tv` | - |
| 287 | `ch_07439c2694` | SESC TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 288 | `ch_5a10c7da47` | TV Justiça - Brasília (DF) | Canal Aberto | Brasília (DF) | `tv` | - |
| 289 | `ch_63f61d2926` | TVE - Porto Alegre (RS) | Canal Aberto | Porto Alegre (RS) | `tv` | Sim |
| 290 | `ch_2b2ad8d0f0` | Al Alam (IR) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 291 | `ch_c7db5f28a8` | Alcarria TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 292 | `ch_d47588416f` | Canal 6 Morelia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 293 | `ch_38555fb613` | DC Council Channel - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 294 | `ch_065cdf182a` | District of Columbia Network - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 295 | `ch_1fcb44b162` | FS1 Salzburg - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 296 | `ch_a5bf126739` | Fadaeya Libeya - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 297 | `ch_f45d6a6c42` | HGTV (Digital Leve) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 298 | `ch_0f1b5809c1` | Holvoet TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 299 | `ch_db14d81941` | ICTV2 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 300 | `ch_c9853846e0` | Interalmeria TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 301 | `ch_b842dc5f33` | KOR SBS G1 - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 302 | `ch_3025f687a5` | L1 Ⓢ - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 303 | `ch_db73f48cf3` | Marca TV (Cotopaxi) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 304 | `ch_5e026fa671` | MyTV Channel (New!) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 305 | `ch_23e1eb3a40` | New Orleans TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 306 | `ch_a98317ccca` | OAN Plus - Roku - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 307 | `ch_b8f9883043` | Omroep Brabant - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 308 | `ch_6bfac372ec` | TMA - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 309 | `ch_39f9047a63` | TV Evangelizar - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 310 | `ch_54cd95bec1` | TV Pai Eterno - Trindade (GO) | Canal Aberto | Trindade (GO) | `tv` | - |
| 311 | `ch_799cc49fce` | The Shopping Channel - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 312 | `ch_81ea5f6bd4` | TvPlay.it - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 313 | `ch_06d9a31568` | USMPTV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 314 | `ch_45cd3a5b37` | WCCA TV Worcester - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 315 | `ch_0b3ca8c61b` | WEST TV - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 316 | `ch_10259aa95c` | War_Zone - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 317 | `ch_2d4cc34380` | Суспільне Хмельницький Ⓢ - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | Sim |
| 318 | `ch_331215e4f9` | 5TV Corrientes - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 319 | `ch_0bc5637dee` | AR:LU82 Canal 10 - 43.1TV - Mar del Plata TV - BA Buenos Aires - Bahia (BA) | Canal Aberto | Bahia (BA) | `tv` | - |
| 320 | `ch_9b9cd45954` | ATV (Peru) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 321 | `ch_777a67aae0` | ATV Sur - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 322 | `ch_93df8e18a4` | Beach TV - 30A - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 323 | `ch_f12e20b2dc` | Beach TV - Panama City - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 324 | `ch_f07e6d5c75` | Beach TV - Pawleys Island - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 325 | `ch_503b9b1751` | CATVE - Cascavel (PR) | Canal Aberto | Cascavel (PR) | `tv` | Sim |
| 326 | `ch_8e59c58d73` | CHILE:Tv Senado 2 - Brasília (DF) | Canal Aberto | Brasília (DF) | `tv` | - |
| 327 | `ch_8b761a3133` | Catve ( CULTURA 2) $$ - Cascavel (PR) | Canal Aberto | Cascavel (PR) | `tv` | - |
| 328 | `ch_9bf2c969ec` | Nagara TV (CA) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 329 | `ch_11d8bed49d` | Novo Tempo - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 330 | `ch_fb8406a12c` | Play TV (New!) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 331 | `ch_adb5108d59` | REDE FAMILIA - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 332 | `ch_cb97b3e817` | RTV Maastricht - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 333 | `ch_810d75c1c2` | RTV Noord Extra - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 334 | `ch_735c583057` | RTV Noordoost Friesland - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 335 | `ch_edf8872576` | RTV Utrecht - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 336 | `ch_d06adeecda` | Super TV (Italy) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 337 | `ch_c583ba52c0` | Super TV Brescia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 338 | `ch_c4b250e938` | TV GRANDE NATAL HDTV BRASIL - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 339 | `ch_873244cf77` | TV Globo Brasilia - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 340 | `ch_e5dfba9598` | TV Kujawy - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 341 | `ch_7685946655` | TV PARANÁ - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 342 | `ch_ce584543a1` | TV Panorama - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 343 | `ch_99d14b1ff4` | TV Vicosa - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 344 | `ch_4b205d2fb8` | TVE - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 345 | `ch_ab6085d4d2` | Tapesh TV (US) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 346 | `ch_1c57eca848` | Tonghua TV 1 Jilin - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 347 | `ch_4c98c835db` | Toronto 360 TV (CA) - Nacional (BR) | Canal Aberto | Nacional (BR) | `tv` | - |
| 348 | `ch_9527e26356` | Anime Ação / link 2 | Infantil | Nacional (BR) | `tv` | - |
| 349 | `ch_5333aec337` | Baby Shark TV | Infantil | Nacional (BR) | `tv` | - |
| 350 | `ch_ae2a96f5e8` | BabyFirst | Infantil | Nacional (BR) | `tv` | - |
| 351 | `ch_ecebcaa313` | Beyblade | Infantil | Nacional (BR) | `tv` | - |
| 352 | `ch_1063943526` | Cartoonito | Infantil | Nacional (BR) | `tv` | - |
| 353 | `ch_69d41b72c4` | D.P.A | Infantil | Nacional (BR) | `tv` | - |
| 354 | `ch_062023d390` | Extrema Kids TV | Infantil | Nacional (BR) | `tv` | - |
| 355 | `ch_2d231864c9` | Geekdot Animes & Desenhos | Infantil | Nacional (BR) | `tv` | - |
| 356 | `ch_d215c37470` | JapanimTV | Infantil | Nacional (BR) | `tv` | - |
| 357 | `ch_3abb314627` | Kartoon Channel! 3 | Infantil | Nacional (BR) | `tv` | - |
| 358 | `ch_ab4dc852c4` | Kartoon Channel! 7 | Infantil | Nacional (BR) | `tv` | - |
| 359 | `ch_a808d1e72c` | KiKA | Infantil | Nacional (BR) | `tv` | - |
| 360 | `ch_225cbfdfc0` | KidsFlix 2 | Infantil | Nacional (BR) | `tv` | - |
| 361 | `ch_9db03cab62` | Kuriakos Kids | Infantil | Nacional (BR) | `tv` | - |
| 362 | `ch_6ff5c2c550` | MAX Anime | Infantil | Nacional (BR) | `tv` | Sim |
| 363 | `ch_f73ebb5cf4` | MeTV Toons | Infantil | Nacional (BR) | `tv` | - |
| 364 | `ch_bd25ba2b86` | Mr Bean Animated | Infantil | Nacional (BR) | `tv` | - |
| 365 | `ch_827dd24988` | Mr Bean Animated - Espírito Santo (ES) | Infantil | Espírito Santo (ES) | `tv` | - |
| 366 | `ch_d75cce9497` | Mr Bean Animated FR | Infantil | Nacional (BR) | `tv` | - |
| 367 | `ch_4329a411e6` | Mr Bean Animated IT | Infantil | Nacional (BR) | `tv` | - |
| 368 | `ch_207aa417cc` | MyToonz | Infantil | Nacional (BR) | `tv` | - |
| 369 | `ch_67fe1ab5f0` | NBX TV KIDS | Infantil | Nacional (BR) | `tv` | - |
| 370 | `ch_419381a4b5` | NickOnline | Infantil | Nacional (BR) | `tv` | - |
| 371 | `ch_3428a76ead` | NickOnline Bob Esponja 24h | Infantil | Nacional (BR) | `tv` | - |
| 372 | `ch_38fa326e85` | Reino Infantil | Infantil | Nacional (BR) | `tv` | - |
| 373 | `ch_f3a07e6235` | TG Junior 2 | Infantil | Nacional (BR) | `tv` | - |
| 374 | `ch_4f3505da3a` | Toon Googles 11 | Infantil | Nacional (BR) | `tv` | - |
| 375 | `ch_a977f7b6be` | Toon Googles 13 | Infantil | Nacional (BR) | `tv` | - |
| 376 | `ch_d88585756e` | Toon Googles 14 | Infantil | Nacional (BR) | `tv` | - |
| 377 | `ch_113d1fa597` | Toon Googles 15 | Infantil | Nacional (BR) | `tv` | - |
| 378 | `ch_9491df0d9a` | Toon Googles 16 | Infantil | Nacional (BR) | `tv` | - |
| 379 | `ch_67cdae9f72` | Toon Googles 20 | Infantil | Nacional (BR) | `tv` | - |
| 380 | `ch_45bff0c404` | Toon Googles 24 | Infantil | Nacional (BR) | `tv` | - |
| 381 | `ch_f8a9f42b53` | Toon Googles 27 | Infantil | Nacional (BR) | `tv` | - |
| 382 | `ch_00df78ddc7` | Toon Googles 28 | Infantil | Nacional (BR) | `tv` | - |
| 383 | `ch_abdf3d884c` | Toon Googles 38 | Infantil | Nacional (BR) | `tv` | - |
| 384 | `ch_cfd4cd1244` | Toon Googles 39 | Infantil | Nacional (BR) | `tv` | - |
| 385 | `ch_f602e84abb` | Toon Googles 4 | Infantil | Nacional (BR) | `tv` | - |
| 386 | `ch_4afceb5cd5` | Toon Googles 40 | Infantil | Nacional (BR) | `tv` | - |
| 387 | `ch_94ecc7ac92` | Toon Googles 41 | Infantil | Nacional (BR) | `tv` | - |
| 388 | `ch_dfee3b36fb` | Toon Googles 44 | Infantil | Nacional (BR) | `tv` | - |
| 389 | `ch_b726cfc01a` | Toon Googles 5 | Infantil | Nacional (BR) | `tv` | - |
| 390 | `ch_63c735d4b3` | Toon Googles 6 | Infantil | Nacional (BR) | `tv` | - |
| 391 | `ch_df2de6297b` | Toon Googles 7 | Infantil | Nacional (BR) | `tv` | - |
| 392 | `ch_0bcdf028a3` | Toon Googles TG Brasil | Infantil | Nacional (BR) | `tv` | - |
| 393 | `ch_f55b1bdb61` | Toon Googles TG Brasil 2 | Infantil | Nacional (BR) | `tv` | - |
| 394 | `ch_d40a82875a` | Xtrema Accion | Infantil | Nacional (BR) | `tv` | - |
| 395 | `ch_5600e7a470` | Xtrema Cartoons | Infantil | Nacional (BR) | `tv` | Sim |
| 396 | `ch_0ded56d918` | Xtrema Cine Clasico | Infantil | Nacional (BR) | `tv` | - |
| 397 | `ch_7553356703` | Yu-Gi-Oh | Infantil | Nacional (BR) | `tv` | - |
| 398 | `ch_4b9404ad45` | 3 ABN KIDS | Infantil | Nacional (BR) | `tv` | - |
| 399 | `ch_79858f6a20` | Anime / Pluto TV Brasil ~ link 2 | Infantil | Nacional (BR) | `tv` | - |
| 400 | `ch_ea29cb9fb3` | Anime – Pluto TV | Infantil | Nacional (BR) | `tv` | - |
| 401 | `ch_a92d1cb0ae` | Baby Einstein | Infantil | Nacional (BR) | `tv` | - |
| 402 | `ch_cd80c8a17f` | Baby Einstein 2 | Infantil | Nacional (BR) | `tv` | - |
| 403 | `ch_c567bea4ce` | Baby Einstein 3 | Infantil | Nacional (BR) | `tv` | - |
| 404 | `ch_f6f540b0c9` | Kids – Pluto TV | Infantil | Nacional (BR) | `tv` | - |
| 405 | `ch_b09ddfdac5` | KidsFlix | Infantil | Nacional (BR) | `tv` | - |
| 406 | `ch_d365571df7` | TG Junior | Infantil | Nacional (BR) | `tv` | - |
| 407 | `ch_674f52cc39` | TG Junior 5 | Infantil | Nacional (BR) | `tv` | - |
| 408 | `ch_0fcb20a0d0` | Toon Googles 17 | Infantil | Nacional (BR) | `tv` | - |
| 409 | `ch_3a145a1b53` | Toon Googles 21 | Infantil | Nacional (BR) | `tv` | - |
| 410 | `ch_1616472ca4` | Toon Googles 34 | Infantil | Nacional (BR) | `tv` | - |
| 411 | `ch_bf5a3a2288` | Toon Googles 9 | Infantil | Nacional (BR) | `tv` | - |
| 412 | `ch_63777be8f1` | Toon Googles en Español | Infantil | Nacional (BR) | `tv` | - |
| 413 | `ch_9b33679d67` | Toon Googles en Español 5 | Infantil | Nacional (BR) | `tv` | - |
| 414 | `ch_915c3a6f90` | Yu-Gi-Oh! – Pluto TV | Infantil | Nacional (BR) | `tv` | - |
| 415 | `ch_4c3816ed65` | Cartoon Network (Digital Leve) | Infantil | Nacional (BR) | `tv` | - |
| 416 | `ch_b5ca78bbfa` | Discovery Kids | Infantil | Nacional (BR) | `tv` | - |
| 417 | `ch_5acbce72d9` | Discovery Kids (Digital Leve) | Infantil | Nacional (BR) | `tv` | - |
| 418 | `ch_871304f82e` | DumDum | Infantil | Nacional (BR) | `tv` | - |
| 419 | `ch_c0c36703db` | Extrema TV | Infantil | Nacional (BR) | `tv` | - |
| 420 | `ch_b7caefa9da` | TV Ra Tim Bum | Infantil | Nacional (BR) | `tv` | - |
| 421 | `ch_e67f916ff5` | Cartoon Network (Turkiye) | Infantil | Nacional (BR) | `tv` | - |
| 422 | `ch_9926481315` | Cartoon Network Latin America South Pacific | Infantil | Nacional (BR) | `tv` | - |
| 423 | `ch_5bf6f3bd36` | Disney Jr. Latin America South | Infantil | Nacional (BR) | `tv` | - |
| 424 | `ch_e74f218b7f` | Teletoon+ (1080i) | Infantil | Nacional (BR) | `tv` | - |
| 425 | `ch_3603674754` | Toonami Aftermath | Infantil | Nacional (BR) | `tv` | - |
| 426 | `ch_a0b52d51a2` | Toonami Aftermath West | Infantil | Nacional (BR) | `tv` | - |
| 427 | `ch_e889c2a4f8` | Tooncast | Infantil | Nacional (BR) | `tv` | - |
| 428 | `ch_873263d888` | Tooncast SouthAmerica | Infantil | Nacional (BR) | `tv` | - |
| 429 | `ch_c00dd06e25` | GLOBO NEWS | Noticiário | Nacional (BR) | `tv` | - |
| 430 | `ch_a7f87d153e` | SBT News | Noticiário | Nacional (BR) | `tv` | - |
| 431 | `ch_5a3bffa7f8` | SBT News op2 | Noticiário | Nacional (BR) | `tv` | - |
| 432 | `ch_eedfaacb37` | Record News | Noticiário | Nacional (BR) | `tv` | Sim |
| 433 | `ch_01fd839b08` | CNN Brasil | Noticiário | Nacional (BR) | `tv` | Sim |
| 434 | `ch_dd7b3cbf27` | Canal GOV | Noticiário | Nacional (BR) | `tv` | - |
| 435 | `ch_949675745e` | Canal Metropolitano de Noticias | Noticiário | Nacional (BR) | `tv` | - |
| 436 | `ch_38c42339e7` | Canal UOL | Noticiário | Nacional (BR) | `tv` | - |
| 437 | `ch_d1cbaf614a` | J3News TV | Noticiário | Nacional (BR) | `tv` | - |
| 438 | `ch_663a07d450` | New Brasil (CloudFront) | Noticiário | Nacional (BR) | `tv` | - |
| 439 | `ch_3be32cab5e` | Reuters | Noticiário | Nacional (BR) | `tv` | - |
| 440 | `ch_f08dbd8336` | STZ TV | Noticiário | Nacional (BR) | `tv` | - |
| 441 | `ch_237f3b7cc5` | TV ALMG - Minas Gerais (MG) | Noticiário | Minas Gerais (MG) | `tv` | - |
| 442 | `ch_6b5820e9aa` | TV Brusque | Noticiário | Nacional (BR) | `tv` | - |
| 443 | `ch_f7663507ba` | TV Ondas Play | Noticiário | Nacional (BR) | `tv` | - |
| 444 | `ch_b119601b8f` | TV Zoom | Noticiário | Nacional (BR) | `tv` | - |
| 445 | `ch_03520035cd` | Aratu On - Salvador (BA) | Noticiário | Salvador (BA) | `tv` | - |
| 446 | `ch_0c9ba48a5f` | Bloomberg TV | Noticiário | Nacional (BR) | `tv` | Sim |
| 447 | `ch_22db9431fb` | Bloomberg TV Europe | Noticiário | Nacional (BR) | `tv` | - |
| 448 | `ch_62d51aeb73` | CBS News | Noticiário | Nacional (BR) | `tv` | Sim |
| 449 | `ch_75b7db29b0` | CBS News USA EN | Noticiário | Internacional | `tv` | - |
| 450 | `ch_7c745f092c` | CNN International | Noticiário | Nacional (BR) | `tv` | - |
| 451 | `ch_0cae870e6e` | Channel NewsAsia EN | Noticiário | Nacional (BR) | `tv` | - |
| 452 | `ch_10937c9af9` | DW Brasil Notícias | Noticiário | Nacional (BR) | `tv` | - |
| 453 | `ch_bc7500d00e` | DW Español Ⓢ | Noticiário | Nacional (BR) | `tv` | - |
| 454 | `ch_6afce73371` | DW en Español | Noticiário | Nacional (BR) | `tv` | - |
| 455 | `ch_04297d9ab9` | DW العربية | Noticiário | Nacional (BR) | `tv` | Sim |
| 456 | `ch_0f805bef95` | EURO NEWS | Noticiário | Nacional (BR) | `tv` | - |
| 457 | `ch_d0cde1dd12` | GB News | Noticiário | Nacional (BR) | `tv` | - |
| 458 | `ch_5a9d1e5c49` | NewsWorld | Noticiário | Nacional (BR) | `tv` | - |
| 459 | `ch_7146885daf` | Rai News 24 | Noticiário | Nacional (BR) | `tv` | Sim |
| 460 | `ch_d8bcf422d7` | Rai Scuola | Noticiário | Nacional (BR) | `tv` | - |
| 461 | `ch_5222b7c3bf` | Reuters Now | Noticiário | Nacional (BR) | `tv` | - |
| 462 | `ch_d425c6fe5a` | SABC News | Noticiário | Nacional (BR) | `tv` | - |
| 463 | `ch_21105b2b1a` | TV Sim São Mateus | Noticiário | Nacional (BR) | `tv` | - |
| 464 | `ch_564294079b` | TV Séries 24h Brasil | Noticiário | Nacional (BR) | `tv` | - |
| 465 | `ch_5e133bd54d` | TV+NEWS | Noticiário | Nacional (BR) | `tv` | - |
| 466 | `ch_96feb692cf` | Yahoo Finance - Local Now | Noticiário | Nacional (BR) | `tv` | - |
| 467 | `ch_6404f521c5` | 24h Catalunya | Noticiário | Nacional (BR) | `tv` | - |
| 468 | `ch_6a605f3ee9` | Black News Channel - Vizio | Noticiário | Nacional (BR) | `tv` | - |
| 469 | `ch_2b06399eca` | Bloomberg | Noticiário | Nacional (BR) | `tv` | - |
| 470 | `ch_517478d41a` | Bloomberg Quicktake EN | Noticiário | Nacional (BR) | `tv` | - |
| 471 | `ch_5c3f834cf3` | CBS News – Pluto TV | Noticiário | Nacional (BR) | `tv` | - |
| 472 | `ch_b783d9336c` | Deutsche Welle | Noticiário | Nacional (BR) | `tv` | - |
| 473 | `ch_d943a5fe37` | Deutsche Welle - DW em inglês | Noticiário | Nacional (BR) | `tv` | Sim |
| 474 | `ch_1692735f0d` | Deutsche Welle / link 2 | Noticiário | Nacional (BR) | `tv` | - |
| 475 | `ch_a1067db5ea` | Euronews em espanhol - Plex | Noticiário | Nacional (BR) | `tv` | - |
| 476 | `ch_d032a45304` | Euronews – Pluto TV | Noticiário | Nacional (BR) | `tv` | - |
| 477 | `ch_b29179f06e` | France 24 FAST English | Noticiário | Nacional (BR) | `tv` | - |
| 478 | `ch_ff42af1900` | France 24 em inglês 2 | Noticiário | Nacional (BR) | `tv` | - |
| 479 | `ch_0ab81e6c0e` | HORRORFYTELEMUNDO NOTICIAS CALIFORNIACBS NEWS LOS ANGELES | Noticiário | Nacional (BR) | `tv` | - |
| 480 | `ch_cc9d60fb41` | Las Vegas - 13 Action News (New!) | Noticiário | Nacional (BR) | `tv` | - |
| 481 | `ch_4ce67e54a3` | Latina Noticias 24/7 | Noticiário | Nacional (BR) | `tv` | - |
| 482 | `ch_f444178da1` | Mercurio Noticias | Noticiário | Nacional (BR) | `tv` | - |
| 483 | `ch_2fda6a9da9` | NewsmaxTV / EUA 2 | Noticiário | Internacional | `tv` | - |
| 484 | `ch_b59a196250` | Newsy | Noticiário | Nacional (BR) | `tv` | - |
| 485 | `ch_86a43ac774` | RTVE 24H | Noticiário | Nacional (BR) | `tv` | - |
| 486 | `ch_be664e86b2` | Scripps News | Noticiário | Nacional (BR) | `tv` | - |
| 487 | `ch_9a5db0e858` | Sic Noticias - Portugal (PT) | Noticiário | Portugal (PT) | `tv` | - |
| 488 | `ch_e6c65c4156` | Sky News Extra 1 | Noticiário | Nacional (BR) | `tv` | - |
| 489 | `ch_052ea8449f` | Sky News Extra 3 | Noticiário | Nacional (BR) | `tv` | - |
| 490 | `ch_1e40f3bf65` | Tsn Tele Sondrio News | Noticiário | Nacional (BR) | `tv` | - |
| 491 | `ch_14d0fb2ff8` | Black News Channel - Xumo | Noticiário | Nacional (BR) | `tv` | - |
| 492 | `ch_e0dea7ef84` | ESPN 3 - Basquete NBA, Motores & Notícias | Noticiário | Nacional (BR) | `tv` | - |
| 493 | `ch_96b105e711` | Dunya News | Noticiário | Nacional (BR) | `tv` | - |
| 494 | `ch_58a7d5bdb8` | NBC News | Noticiário | Nacional (BR) | `tv` | - |
| 495 | `ch_1c487d7aa1` | News 24 | Noticiário | Nacional (BR) | `tv` | - |
| 496 | `ch_8c35ae0839` | News 24 - Albânia | Noticiário | Nacional (BR) | `tv` | - |
| 497 | `ch_93f68c1758` | Newsmax TV | Noticiário | Nacional (BR) | `tv` | - |
| 498 | `ch_fa49c0cd73` | Nongan News | Noticiário | Nacional (BR) | `tv` | - |
| 499 | `ch_75546e35a9` | Omaha -3News Now (New!) | Noticiário | Nacional (BR) | `tv` | - |
| 500 | `ch_36533424a2` | Sky News - Austrália | Noticiário | Nacional (BR) | `tv` | - |
| 501 | `ch_ced1002e28` | BandSports (Digital Leve) | Esporte | Nacional (BR) | `tv` | - |
| 502 | `ch_67d1da8685` | Barça One | Esporte | Nacional (BR) | `tv` | - |
| 503 | `ch_651be00d52` | Canal 15 ILCE Summa Sabres | Esporte | Nacional (BR) | `tv` | - |
| 504 | `ch_48da7668f7` | Craction TV - LG | Esporte | Nacional (BR) | `tv` | - |
| 505 | `ch_3da72f60c4` | ESPN MXESPN XTRAFox Sports MXFox Sports2 MXFox Sports 3 MXFox DeportesFox Deportes XumoTv | Esporte | Nacional (BR) | `tv` | - |
| 506 | `ch_6ca2a97e78` | FIFA PLUS | Esporte | Nacional (BR) | `tv` | - |
| 507 | `ch_371bb298ec` | FIFA+ | Esporte | Nacional (BR) | `tv` | Sim |
| 508 | `ch_a514fbcfdc` | FIFA+ Brasil | Esporte | Nacional (BR) | `tv` | - |
| 509 | `ch_b596e95fec` | FIFA+ French | Esporte | Nacional (BR) | `tv` | - |
| 510 | `ch_a9f6952c89` | FIFA+ German | Esporte | Nacional (BR) | `tv` | - |
| 511 | `ch_b40aac37ef` | FIFA+ Hispanic America | Esporte | Nacional (BR) | `tv` | - |
| 512 | `ch_3ce2036ff3` | FIFA+ Women | Esporte | Nacional (BR) | `tv` | - |
| 513 | `ch_d5e351df88` | GLORY Kickboxing | Esporte | Nacional (BR) | `tv` | - |
| 514 | `ch_51423ae17f` | Grappling Network | Esporte | Nacional (BR) | `tv` | - |
| 515 | `ch_70b7e7bbac` | RUNTIME ACTION | Esporte | Nacional (BR) | `tv` | - |
| 516 | `ch_5711b8bdd6` | Racer Brasil | Esporte | Nacional (BR) | `tv` | - |
| 517 | `ch_cc2c37e151` | Red Bull TV | Esporte | Nacional (BR) | `tv` | Sim |
| 518 | `ch_7e6f814dc4` | SportOutdoor.tv | Esporte | Nacional (BR) | `tv` | - |
| 519 | `ch_0a793da518` | TV9 Telemaremma | Esporte | Nacional (BR) | `tv` | - |
| 520 | `ch_ae5c210464` | Turbo | Esporte | Nacional (BR) | `tv` | - |
| 521 | `ch_b342b6de4a` | World Poker Tour | Esporte | Nacional (BR) | `tv` | Sim |
| 522 | `ch_68072093c3` | eSports Max TV | Esporte | Nacional (BR) | `tv` | - |
| 523 | `ch_d72e1dfbb9` | ge Fast Globo Esporte | Esporte | Nacional (BR) | `tv` | - |
| 524 | `ch_415a7d2e28` | Billiard TV 4 | Esporte | Nacional (BR) | `tv` | - |
| 525 | `ch_cbba8e352d` | FIFA+ Italy | Esporte | Nacional (BR) | `tv` | - |
| 526 | `ch_d07699f9e9` | FIFA+ Spain | Esporte | Nacional (BR) | `tv` | - |
| 527 | `ch_874f7921b2` | FTF Sports / EUA 2 | Esporte | Internacional | `tv` | - |
| 528 | `ch_b65a76ef91` | Motorvision | Esporte | Nacional (BR) | `tv` | Sim |
| 529 | `ch_291e2f2a93` | Motorvision 14 | Esporte | Nacional (BR) | `tv` | - |
| 530 | `ch_528499e13e` | Motorvision 15 | Esporte | Nacional (BR) | `tv` | - |
| 531 | `ch_193687d6ea` | Motorvision 2 | Esporte | Nacional (BR) | `tv` | - |
| 532 | `ch_1b682392b2` | Motorvision 3 | Esporte | Nacional (BR) | `tv` | - |
| 533 | `ch_3ce159c407` | Motorvision 4 | Esporte | Nacional (BR) | `tv` | - |
| 534 | `ch_1865d89a1c` | Motorvision / Castelaño y Inglés / link 2 | Esporte | Nacional (BR) | `tv` | - |
| 535 | `ch_f2236032d7` | NHRA Championship Drag Racing 1 | Esporte | Nacional (BR) | `tv` | - |
| 536 | `ch_2267f242a7` | NHRA Championship Drag Racing 2 | Esporte | Nacional (BR) | `tv` | - |
| 537 | `ch_e5e34b875f` | NHRA Championship Drag Racing 3 | Esporte | Nacional (BR) | `tv` | - |
| 538 | `ch_52a3608e49` | NHRA Championship Drag Racing 5 | Esporte | Nacional (BR) | `tv` | - |
| 539 | `ch_e44b892e58` | PFL MMA – Pluto TV | Esporte | Nacional (BR) | `tv` | - |
| 540 | `ch_585aa55527` | STADIUM SPORTS | Esporte | Nacional (BR) | `tv` | - |
| 541 | `ch_73898ccdfb` | Sport – Pluto TV | Esporte | Nacional (BR) | `tv` | - |
| 542 | `ch_20deda8746` | Swerve Sports | Esporte | Internacional | `tv` | - |
| 543 | `ch_a9a3569372` | TIGO SportsFuboTv FS US | Esporte | Nacional (BR) | `tv` | - |
| 544 | `ch_4413256a98` | Unbeaten Sports – Pluto TV | Esporte | Nacional (BR) | `tv` | - |
| 545 | `ch_5e64fbcf4a` | Wired2Fish TV - SportsTribal | Esporte | Nacional (BR) | `tv` | - |
| 546 | `ch_f63f6ea6c1` | World Billiards TV | Esporte | Nacional (BR) | `tv` | - |
| 547 | `ch_e9b51a40cc` | World poker tour – Pluto TV | Esporte | Nacional (BR) | `tv` | - |
| 548 | `ch_18cdfa4100` | CazéTV - Futebol ao Vivo, Copa & Campeonatos | Esporte | Nacional (BR) | `tv` | - |
| 549 | `ch_d9ffdb1873` | Combate - UFC, MMA, Boxe & Lutas Marciais | Esporte | Nacional (BR) | `tv` | - |
| 550 | `ch_d73d162b34` | ESPN (Digital Leve) | Esporte | Nacional (BR) | `tv` | - |
| 551 | `ch_cb5e57fc9f` | ESPN 2 - Esportes Americanos, Tênis & Futebol | Esporte | Nacional (BR) | `tv` | - |
| 552 | `ch_3199439ad0` | ESPN 4 - LaLiga, Serie A Italiana & Documentários | Esporte | Nacional (BR) | `tv` | - |
| 553 | `ch_5108aabff5` | ESPN 5 - Esportes Globais & Variedades | Esporte | Nacional (BR) | `tv` | - |
| 554 | `ch_1b11322d5d` | ESPN Brasil - Futebol Internacional, Premier League & Linha de Passe | Esporte | Nacional (BR) | `tv` | - |
| 555 | `ch_f0be86a738` | ESPN 4 | Esporte | Nacional (BR) | `tv` | - |
| 556 | `ch_ee8a3dd08c` | Suspilne Sport | Esporte | Nacional (BR) | `tv` | - |
| 557 | `ch_94adc07077` | 24 Hour Free Movies | Filmes | Nacional (BR) | `tv` | Sim |
| 558 | `ch_d74d0f8bbb` | AVA Series | Filmes | Nacional (BR) | `tv` | - |
| 559 | `ch_7ee1338bfe` | Adrenalina Pura TV | Filmes | Nacional (BR) | `tv` | - |
| 560 | `ch_1a7054e042` | Afra Film | Filmes | Nacional (BR) | `tv` | - |
| 561 | `ch_df264625da` | All Weddings WE tv | Filmes | Nacional (BR) | `tv` | - |
| 562 | `ch_92edaaa9b4` | BBC Drama | Filmes | Nacional (BR) | `tv` | - |
| 563 | `ch_9ad054239b` | BBC Drama – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 564 | `ch_30294cab65` | Black Cinema | Filmes | Nacional (BR) | `tv` | Sim |
| 565 | `ch_7f497b0bab` | CINDIE TV Cinema | Filmes | Nacional (BR) | `tv` | - |
| 566 | `ch_3879739520` | CINEPIX | Filmes | Nacional (BR) | `tv` | - |
| 567 | `ch_7a728a8975` | Cafe Film | Filmes | Nacional (BR) | `tv` | - |
| 568 | `ch_64c50bf92e` | Canal Cine Dios | Filmes | Nacional (BR) | `tv` | - |
| 569 | `ch_10a2b4337e` | Canal Educação | Filmes | Nacional (BR) | `tv` | - |
| 570 | `ch_5e43ecc9f1` | Canal de filme para crianças | Filmes | Nacional (BR) | `tv` | - |
| 571 | `ch_bac2258010` | Canal de filme para crianças 2 | Filmes | Nacional (BR) | `tv` | - |
| 572 | `ch_8f58df2fc5` | Cindie Lite | Filmes | Nacional (BR) | `tv` | - |
| 573 | `ch_736453a9ef` | Cine Comedia Pluto Tv | Filmes | Nacional (BR) | `tv` | - |
| 574 | `ch_d5ab966524` | Cine Espanto | Filmes | Nacional (BR) | `tv` | - |
| 575 | `ch_02494f7ef1` | Cine Estrella | Filmes | Nacional (BR) | `tv` | - |
| 576 | `ch_8af8dd51a7` | Cinema Italiano – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 577 | `ch_090b2fa4bf` | Cinemax LatAm | Filmes | Nacional (BR) | `tv` | - |
| 578 | `ch_25bcc6c09f` | Cinepride / EUA / Galxy TV 2 | Filmes | Internacional | `tv` | - |
| 579 | `ch_207ad7f3df` | Cinepride / EUA / Galxy TV 3 | Filmes | Internacional | `tv` | - |
| 580 | `ch_f77486dde0` | City Eden KinoAction | Filmes | Nacional (BR) | `tv` | - |
| 581 | `ch_d49e493265` | City Eden KinoAsia | Filmes | Nacional (BR) | `tv` | - |
| 582 | `ch_ccf0fa0c88` | City Eden KinoKlassika | Filmes | Nacional (BR) | `tv` | - |
| 583 | `ch_d195035af1` | City Eden KinoMistika | Filmes | Nacional (BR) | `tv` | - |
| 584 | `ch_35d5ee8278` | Classic Movies - Portugal (PT) | Filmes | Portugal (PT) | `tv` | Sim |
| 585 | `ch_c83e71680a` | Classique TV Filmes Clássicos | Filmes | Nacional (BR) | `tv` | - |
| 586 | `ch_997abf7ad7` | Colors Cineplex | Filmes | Nacional (BR) | `tv` | - |
| 587 | `ch_fc83c08f11` | Cosmos Tv | Filmes | Nacional (BR) | `tv` | - |
| 588 | `ch_034a272945` | Dark Matter | Filmes | Nacional (BR) | `tv` | - |
| 589 | `ch_22182c6dd2` | Dark Matter TV | Filmes | Nacional (BR) | `tv` | - |
| 590 | `ch_1957612aaf` | Doctor Who Classic - Portugal (PT) | Filmes | Portugal (PT) | `tv` | - |
| 591 | `ch_ab12d44a5e` | ETV Cinema (396p) | Filmes | Nacional (BR) | `tv` | - |
| 592 | `ch_e62dd480ca` | FILMBOX+ Festival | Filmes | Nacional (BR) | `tv` | - |
| 593 | `ch_6308d4a183` | Film Drama – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 594 | `ch_bec91f7c34` | Filmelier TV | Filmes | Nacional (BR) | `tv` | - |
| 595 | `ch_0f632638d5` | Filmelier TV Brasil | Filmes | Nacional (BR) | `tv` | - |
| 596 | `ch_5546079c1e` | Flicks of Fury | Filmes | Nacional (BR) | `tv` | Sim |
| 597 | `ch_5b6977bd53` | FrightFlix / Galxy TV 2 | Filmes | Nacional (BR) | `tv` | - |
| 598 | `ch_b08925a16a` | FrightFlix / Galxy TV 3 | Filmes | Nacional (BR) | `tv` | - |
| 599 | `ch_5eb91e6d96` | Galxy TV | Filmes | Nacional (BR) | `tv` | - |
| 600 | `ch_7bd921665f` | Goldmines | Filmes | Nacional (BR) | `tv` | - |
| 601 | `ch_3c0bb1305b` | Grjngo - Film Western | Filmes | Nacional (BR) | `tv` | - |
| 602 | `ch_2f3969fb23` | Grjngo Western Movies | Filmes | Nacional (BR) | `tv` | - |
| 603 | `ch_73e8a2b90a` | HBO Xtreme | Filmes | Nacional (BR) | `tv` | - |
| 604 | `ch_5ee4b2035b` | Hallmark Movies & More | Filmes | Nacional (BR) | `tv` | - |
| 605 | `ch_0630716dde` | Hi-YAH! | Filmes | Nacional (BR) | `tv` | - |
| 606 | `ch_c7c7fcbd38` | Hi-YAH! - Plex | Filmes | Nacional (BR) | `tv` | - |
| 607 | `ch_717a9fde73` | Hi-YAH! / link 5 | Filmes | Nacional (BR) | `tv` | - |
| 608 | `ch_77fe3466e3` | Impossible Quiz Show | Filmes | Nacional (BR) | `tv` | - |
| 609 | `ch_5450c5adfe` | Inside Crime | Filmes | Nacional (BR) | `tv` | - |
| 610 | `ch_13645d56be` | Itage TV | Filmes | Nacional (BR) | `tv` | - |
| 611 | `ch_78eb06ecd8` | Judge Nosey | Filmes | Nacional (BR) | `tv` | - |
| 612 | `ch_98fdb3210a` | KMovies - legenda em inglês | Filmes | Nacional (BR) | `tv` | - |
| 613 | `ch_1a24e0d6b7` | KMovies 2 - legenda em inglês | Filmes | Nacional (BR) | `tv` | - |
| 614 | `ch_e72e2d686e` | KMovies 3 - legenda em inglês | Filmes | Nacional (BR) | `tv` | - |
| 615 | `ch_ad08cac7c0` | Kuriakos Cine | Filmes | Nacional (BR) | `tv` | - |
| 616 | `ch_6fd398c8a8` | Lollywood TV | Filmes | Nacional (BR) | `tv` | - |
| 617 | `ch_2660cce377` | MBC Drama | Filmes | Nacional (BR) | `tv` | - |
| 618 | `ch_785512f51b` | MIAMI VICE E CONVIDADOS | Filmes | Nacional (BR) | `tv` | - |
| 619 | `ch_69388463db` | MY TIME MOVIES | Filmes | Nacional (BR) | `tv` | - |
| 620 | `ch_7b75826dfb` | Made In Hollywood | Filmes | Nacional (BR) | `tv` | - |
| 621 | `ch_9ee8af785a` | Magnificent Movies Network | Filmes | Nacional (BR) | `tv` | - |
| 622 | `ch_59005a9867` | Malhação Fast | Filmes | Nacional (BR) | `tv` | Sim |
| 623 | `ch_ff2528cc63` | MasterChef Brasil - RunTime TV | Filmes | Nacional (BR) | `tv` | - |
| 624 | `ch_3680f0080f` | Maverick Black Cinema | Filmes | Nacional (BR) | `tv` | Sim |
| 625 | `ch_ff676f024c` | Maverick Black Cinema - Plex EUA | Filmes | Nacional (BR) | `tv` | - |
| 626 | `ch_f6928dae4e` | Midsomer Murders | Filmes | Nacional (BR) | `tv` | - |
| 627 | `ch_008c95b91e` | MovieSphere | Filmes | Nacional (BR) | `tv` | Sim |
| 628 | `ch_963fab6348` | MovieSphere Gold WFXT | Filmes | Nacional (BR) | `tv` | - |
| 629 | `ch_383ed1a22e` | Movies! KPVM-LD | Filmes | Nacional (BR) | `tv` | - |
| 630 | `ch_369a49f003` | MyTime Movie Network - França | Filmes | Nacional (BR) | `tv` | - |
| 631 | `ch_fac14f343e` | MyTime Movie Network Brasil | Filmes | Nacional (BR) | `tv` | - |
| 632 | `ch_ae148af934` | NBX TV | Filmes | Nacional (BR) | `tv` | - |
| 633 | `ch_2c7c968fcb` | NBX TV PIPOCA | Filmes | Nacional (BR) | `tv` | - |
| 634 | `ch_dfe6ecb5d9` | Nashe Novoe Kino | Filmes | Nacional (BR) | `tv` | - |
| 635 | `ch_3d40ba812f` | OuterSphere | Filmes | Nacional (BR) | `tv` | - |
| 636 | `ch_2449bc1f4c` | PARAMONT MOVIES | Filmes | Nacional (BR) | `tv` | - |
| 637 | `ch_cf5867eebe` | PARAMOUNT MOVIES | Filmes | Nacional (BR) | `tv` | - |
| 638 | `ch_f5a86618b2` | PBS Antiques Roadshow | Filmes | Nacional (BR) | `tv` | - |
| 639 | `ch_af49ae081c` | Pitaara | Filmes | Nacional (BR) | `tv` | - |
| 640 | `ch_b029ffb426` | Pluto TV Cine Romance LatAm | Filmes | Nacional (BR) | `tv` | - |
| 641 | `ch_029848dc98` | Pluto TV Kultfilm | Filmes | Nacional (BR) | `tv` | - |
| 642 | `ch_3ecf4b3290` | Pocket Films | Filmes | Nacional (BR) | `tv` | - |
| 643 | `ch_986b45893a` | Popcorn Central | Filmes | Nacional (BR) | `tv` | - |
| 644 | `ch_2baba0a135` | RUN TIME CINE | Filmes | Nacional (BR) | `tv` | - |
| 645 | `ch_007aed9f86` | RUN:TIME CINE - ESP | Filmes | Nacional (BR) | `tv` | - |
| 646 | `ch_49a033cd50` | Run Time Cine y Series | Filmes | Nacional (BR) | `tv` | - |
| 647 | `ch_f5fd91a313` | RunTime Ação / Brasil ~ link 2 | Filmes | Nacional (BR) | `tv` | - |
| 648 | `ch_c17408316e` | Runtime Español - Plex | Filmes | Nacional (BR) | `tv` | - |
| 649 | `ch_dcb2b4f820` | SL 1 | Filmes | Nacional (BR) | `tv` | - |
| 650 | `ch_aa6f79bc84` | Serie – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 651 | `ch_960913fcda` | Shubh Cinema TV | Filmes | Nacional (BR) | `tv` | - |
| 652 | `ch_38af2d41e3` | Sony One Blacklist | Filmes | Nacional (BR) | `tv` | - |
| 653 | `ch_ee7f484698` | Star Cinema | Filmes | Nacional (BR) | `tv` | - |
| 654 | `ch_ad1687177a` | Star Trek: The Original Series – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 655 | `ch_8109eaa3b5` | Suriyan TV | Filmes | Nacional (BR) | `tv` | - |
| 656 | `ch_ce3631e114` | TG Movies | Filmes | Nacional (BR) | `tv` | - |
| 657 | `ch_65627c523d` | TG Movies 2 | Filmes | Nacional (BR) | `tv` | - |
| 658 | `ch_cf3521ccdd` | TG Movies 4 | Filmes | Nacional (BR) | `tv` | - |
| 659 | `ch_873b1a55a0` | TG Movies 5 | Filmes | Nacional (BR) | `tv` | - |
| 660 | `ch_108fef9841` | TOP MIX TV 04 | Filmes | Nacional (BR) | `tv` | - |
| 661 | `ch_7d5a92fc09` | TV CNU | Filmes | Nacional (BR) | `tv` | - |
| 662 | `ch_2ddc29fb52` | TV MZ | Filmes | Nacional (BR) | `tv` | - |
| 663 | `ch_7428443916` | TV Universal | Filmes | Nacional (BR) | `tv` | - |
| 664 | `ch_8c0fefd75a` | TVE Star | Filmes | Nacional (BR) | `tv` | - |
| 665 | `ch_6be320e3df` | Telecine Cult | Filmes | Nacional (BR) | `tv` | Sim |
| 666 | `ch_ddc07f25cd` | Thalaa TV | Filmes | Nacional (BR) | `tv` | Sim |
| 667 | `ch_98ced65d76` | The Lone Star Channel - Rakuten | Filmes | Nacional (BR) | `tv` | - |
| 668 | `ch_3645c7ebd3` | Tolly TV | Filmes | Nacional (BR) | `tv` | Sim |
| 669 | `ch_f1193c159d` | Tv Explosãofm | Filmes | Nacional (BR) | `tv` | - |
| 670 | `ch_41839f7554` | Tv ktv brasil | Filmes | Nacional (BR) | `tv` | - |
| 671 | `ch_518155d33c` | Watch it Scream! | Filmes | Nacional (BR) | `tv` | - |
| 672 | `ch_d716825bc5` | Whiplash Cinema | Filmes | Nacional (BR) | `tv` | - |
| 673 | `ch_2bf0d164c0` | Wu Tang Collection | Filmes | Nacional (BR) | `tv` | - |
| 674 | `ch_6d8a7b7dff` | tv cidade brasil | Filmes | Nacional (BR) | `tv` | - |
| 675 | `ch_14fdd94b55` | 30A TV Classic Movies - Portugal (PT) | Filmes | Portugal (PT) | `tv` | - |
| 676 | `ch_595afb6b34` | ARTFLIX Movie Classics | Filmes | Nacional (BR) | `tv` | - |
| 677 | `ch_82a1feefe8` | Cine Nanar | Filmes | Nacional (BR) | `tv` | - |
| 678 | `ch_825a3cd231` | Cine Western (France) | Filmes | Nacional (BR) | `tv` | - |
| 679 | `ch_608451a8fb` | EBS Cinema | Filmes | Nacional (BR) | `tv` | - |
| 680 | `ch_4352fb06b2` | Film Thriller – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 681 | `ch_41a564d553` | Horror – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 682 | `ch_30ef75c90c` | Movies Action | Filmes | Nacional (BR) | `tv` | - |
| 683 | `ch_ca036ac70a` | Movies Thriller | Filmes | Nacional (BR) | `tv` | - |
| 684 | `ch_fea67941b9` | MyTime Movie Network (Mexico) | Filmes | Nacional (BR) | `tv` | - |
| 685 | `ch_ce9cbde70b` | MyTime Movie Network (Spain) | Filmes | Nacional (BR) | `tv` | - |
| 686 | `ch_0b6ddea17b` | MyTime Movie Network (United Kingdom) | Filmes | Nacional (BR) | `tv` | - |
| 687 | `ch_4278ad52da` | MyTime Movie Network East | Filmes | Nacional (BR) | `tv` | - |
| 688 | `ch_33fa80cec9` | RUN:TIME ROMANCE - ESP | Filmes | Nacional (BR) | `tv` | - |
| 689 | `ch_c462417f7c` | RUN:TIME THRILLER - ESP | Filmes | Nacional (BR) | `tv` | - |
| 690 | `ch_f94105813f` | RUNTIME COMEDIA | Filmes | Nacional (BR) | `tv` | - |
| 691 | `ch_6acf1a4159` | Run Time Romance | Filmes | Nacional (BR) | `tv` | - |
| 692 | `ch_02697e10c9` | Runtime Espanol | Filmes | Nacional (BR) | `tv` | - |
| 693 | `ch_e4e0c1a122` | Sci-Fi Pluto Tv | Filmes | Nacional (BR) | `tv` | Sim |
| 694 | `ch_80962d8136` | Silk Way Cinema | Filmes | Nacional (BR) | `tv` | - |
| 695 | `ch_928787b907` | Sony Movies | Filmes | Nacional (BR) | `tv` | - |
| 696 | `ch_fa3d6b1383` | Sony One Favoris | Filmes | Nacional (BR) | `tv` | - |
| 697 | `ch_587b237c47` | Star Maa Movies | Filmes | Nacional (BR) | `tv` | - |
| 698 | `ch_5ca2f5bd54` | TVCARiB Cinema | Filmes | Nacional (BR) | `tv` | - |
| 699 | `ch_384f0b4656` | Western – Pluto TV | Filmes | Nacional (BR) | `tv` | - |
| 700 | `ch_11f0f7a90f` | 70s Cinema | Filmes | Nacional (BR) | `tv` | - |
| 701 | `ch_ff421ad063` | 80s Rewind | Filmes | Nacional (BR) | `tv` | - |
| 702 | `ch_e1fb713df1` | 90s Throwback | Filmes | Nacional (BR) | `tv` | - |
| 703 | `ch_e64a6bdbed` | AXN (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 704 | `ch_0dcae17717` | Cinemax 2 | Filmes | Nacional (BR) | `tv` | - |
| 705 | `ch_3dc774eb54` | Groovy TV | Filmes | Nacional (BR) | `tv` | - |
| 706 | `ch_140744118b` | Indiyskoye Kino | Filmes | Nacional (BR) | `tv` | - |
| 707 | `ch_3e23165a08` | Kinomix | Filmes | Nacional (BR) | `tv` | - |
| 708 | `ch_40ba611d1f` | Latina Clasicos | Filmes | Nacional (BR) | `tv` | - |
| 709 | `ch_0e17409471` | Lifetime (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 710 | `ch_ba214528f8` | MAX4 | Filmes | Nacional (BR) | `tv` | Sim |
| 711 | `ch_caffc5e42e` | MWD Movies | Filmes | Nacional (BR) | `tv` | - |
| 712 | `ch_69e036652b` | Movies 1 | Filmes | Nacional (BR) | `tv` | - |
| 713 | `ch_7290778e6a` | Paramount Movie Channel | Filmes | Nacional (BR) | `tv` | - |
| 714 | `ch_7b6883fae1` | Paramount Network | Filmes | Nacional (BR) | `tv` | - |
| 715 | `ch_e1184d3806` | Pluto TV Action | Filmes | Nacional (BR) | `tv` | - |
| 716 | `ch_dd040fbea0` | Pluto TV Comedy | Filmes | Nacional (BR) | `tv` | - |
| 717 | `ch_ae5d24a3fb` | Pluto TV Crime Movies | Filmes | Nacional (BR) | `tv` | - |
| 718 | `ch_588069b052` | Pluto TV Cult Films | Filmes | Nacional (BR) | `tv` | - |
| 719 | `ch_a1709e122a` | Pluto TV Documentaries | Filmes | Nacional (BR) | `tv` | - |
| 720 | `ch_899c3fe6d1` | Pluto TV Drama | Filmes | Nacional (BR) | `tv` | - |
| 721 | `ch_e676ad4613` | Pluto TV Fantastic | Filmes | Nacional (BR) | `tv` | - |
| 722 | `ch_d835be44a6` | Pluto TV Horror | Filmes | Nacional (BR) | `tv` | - |
| 723 | `ch_178e6b9bab` | Pluto TV Romance | Filmes | Nacional (BR) | `tv` | - |
| 724 | `ch_6f95d6b6a0` | Pluto TV Spotlight | Filmes | Nacional (BR) | `tv` | - |
| 725 | `ch_2c94b8ab34` | Pluto TV Staff Picks | Filmes | Nacional (BR) | `tv` | - |
| 726 | `ch_cb4f4f983a` | Pluto TV Terror | Filmes | Nacional (BR) | `tv` | - |
| 727 | `ch_b1da98f63e` | Pluto TV Thrillers | Filmes | Nacional (BR) | `tv` | - |
| 728 | `ch_bcfdb6ab7d` | Pluto TV Westerns | Filmes | Nacional (BR) | `tv` | - |
| 729 | `ch_b82867720d` | Sony Channel (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 730 | `ch_2de23e6cd5` | Sony Movies (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 731 | `ch_536af88e75` | Space (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 732 | `ch_8c6875f1c9` | Studio Universal Latin America Brazil | Filmes | Nacional (BR) | `tv` | - |
| 733 | `ch_9a92cf76b1` | TNT (Digital Leve) | Filmes | Nacional (BR) | `tv` | - |
| 734 | `ch_f1fb1fef7b` | TNT Novelas | Filmes | Nacional (BR) | `tv` | - |
| 735 | `ch_2f8e6bd83c` | TV 21 | Filmes | Nacional (BR) | `tv` | - |
| 736 | `ch_6dfbceb231` | Telecine Fun | Filmes | Nacional (BR) | `tv` | - |
| 737 | `ch_38e8a264ae` | Telecine Premium | Filmes | Nacional (BR) | `tv` | - |
| 738 | `ch_83150773af` | Telecine Touch | Filmes | Nacional (BR) | `tv` | - |
| 739 | `ch_a705f91690` | The Asylum | Filmes | Nacional (BR) | `tv` | - |
| 740 | `ch_0eb3397d24` | Warner TV | Filmes | Nacional (BR) | `tv` | - |
| 741 | `ch_d2328d5eab` | AXN Latin America South | Filmes | Nacional (BR) | `tv` | - |
| 742 | `ch_b3bf07528d` | Action 24 | Filmes | Nacional (BR) | `tv` | - |
| 743 | `ch_ddec77f2f8` | Cine Sony | Filmes | Nacional (BR) | `tv` | - |
| 744 | `ch_88310e60ac` | CineLatino | Filmes | Nacional (BR) | `tv` | - |
| 745 | `ch_2281c3a015` | Cinecanal Pacific | Filmes | Nacional (BR) | `tv` | - |
| 746 | `ch_caac2592f7` | Cinecanal South | Filmes | Nacional (BR) | `tv` | - |
| 747 | `ch_5f8ac00f47` | Cinemax Classics | Filmes | Nacional (BR) | `tv` | - |
| 748 | `ch_45da63a504` | Cinemax West | Filmes | Nacional (BR) | `tv` | - |
| 749 | `ch_e9575ae419` | Claro Cinema | Filmes | Nacional (BR) | `tv` | - |
| 750 | `ch_c8c7af320c` | FILMBOX+ Action | Filmes | Nacional (BR) | `tv` | - |
| 751 | `ch_50cf060d9f` | FILMBOX+ Comedy | Filmes | Nacional (BR) | `tv` | - |
| 752 | `ch_1cd87915f2` | FILMBOX+ Emotion | Filmes | Nacional (BR) | `tv` | - |
| 753 | `ch_ff871f7b77` | HBO 2 Latin America | Filmes | Nacional (BR) | `tv` | - |
| 754 | `ch_a45dd76982` | Rai Movie | Filmes | Nacional (BR) | `tv` | - |
| 755 | `ch_727495fcb2` | TELECINE ACTION | Filmes | Nacional (BR) | `tv` | - |
| 756 | `ch_792ffdda45` | Universal Cinema | Filmes | Nacional (BR) | `tv` | - |
| 757 | `ch_70558a2405` | Warner Channel South | Filmes | Nacional (BR) | `tv` | - |
| 758 | `ch_e02ee1e186` | like Gecko) Chrome/149.0.0.0 Safari/537.3" group-title="Movies / Movies",AXN Movies (Portugal) - Portugal (PT) | Filmes | Portugal (PT) | `tv` | - |
| 759 | `ch_2ec9aa680b` | Chamame TV | Música | Nacional (BR) | `tv` | - |
| 760 | `ch_2b1fc44ef6` | Deluxe Music | Música | Nacional (BR) | `tv` | - |
| 761 | `ch_03eff88dde` | Deluxe Rap | Música | Nacional (BR) | `tv` | - |
| 762 | `ch_cdf402e7d8` | Drone TV | Música | Nacional (BR) | `tv` | - |
| 763 | `ch_fb8eaffa17` | Festiva Country Music - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 764 | `ch_87aa0050f1` | Hit FM Tv | Música | Nacional (BR) | `tv` | - |
| 765 | `ch_ec5870e7b4` | Mubeat / música coreana 2 | Música | Nacional (BR) | `tv` | Sim |
| 766 | `ch_177c709b6d` | Onda Web Radio Tv | Música | Nacional (BR) | `tv` | - |
| 767 | `ch_136fbcf013` | People Are Awesome | Música | Nacional (BR) | `tv` | Sim |
| 768 | `ch_061fbfa397` | Qello Concerts by Stingray | Música | Nacional (BR) | `tv` | - |
| 769 | `ch_2d7cc9d407` | Qwest TV | Música | Nacional (BR) | `tv` | - |
| 770 | `ch_57d4c44a57` | R.S.C. Tv (Radio Studio Centrale) | Música | Nacional (BR) | `tv` | - |
| 771 | `ch_f3c4f4f820` | Radio Birikina TV | Música | Nacional (BR) | `tv` | - |
| 772 | `ch_ea990e2b76` | Radio Ibiza Tv | Música | Nacional (BR) | `tv` | - |
| 773 | `ch_bc4d23bcc8` | Radio Number One Tv | Música | Nacional (BR) | `tv` | - |
| 774 | `ch_0665007bbd` | Stingray Greatest Hits | Música | Nacional (BR) | `tv` | - |
| 775 | `ch_d0664dece2` | Stingray Naturescape | Música | Nacional (BR) | `tv` | - |
| 776 | `ch_936dc373b5` | Stingray: Hitlist | Música | Nacional (BR) | `tv` | - |
| 777 | `ch_10fe621b06` | Stingray: Remember the 80’s | Música | Nacional (BR) | `tv` | - |
| 778 | `ch_649e745d74` | Trace Brazuca | Música | Nacional (BR) | `tv` | Sim |
| 779 | `ch_fcc3c3f2b8` | Tv Mix Belém 100.9 FM | Música | Nacional (BR) | `tv` | - |
| 780 | `ch_2b712509bd` | Vagalume Funk | Música | Nacional (BR) | `tv` | - |
| 781 | `ch_7a588700f1` | Vagalume Vibe | Música | Nacional (BR) | `tv` | - |
| 782 | `ch_87425864ae` | Vevo '90s & '00s | Música | Nacional (BR) | `tv` | - |
| 783 | `ch_85e5292675` | Vevo Pop | Música | Nacional (BR) | `tv` | - |
| 784 | `ch_aab784c887` | 3ABN Praise Him | Música | Internacional | `tv` | - |
| 785 | `ch_24282f8cc6` | Business Rockstars - Galxy TV | Música | Nacional (BR) | `tv` | - |
| 786 | `ch_d02b8c626c` | Business Rockstars / Galxy TV 2 | Música | Nacional (BR) | `tv` | - |
| 787 | `ch_f4c4def95a` | Classic Arts Showcase EN - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 788 | `ch_0a69675195` | Clubbing TV | Música | Nacional (BR) | `tv` | Sim |
| 789 | `ch_54f503cda8` | Clubbing TV 2 | Música | Nacional (BR) | `tv` | - |
| 790 | `ch_919e3a6619` | DASDING 90.8 | Música | Nacional (BR) | `tv` | - |
| 791 | `ch_d74b18d9d8` | Deluxe Dance | Música | Nacional (BR) | `tv` | - |
| 792 | `ch_2e0549ca13` | Festiva Top 40 TV | Música | Internacional | `tv` | - |
| 793 | `ch_6bb4c747f7` | K-Pop – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 794 | `ch_e0ff28a83e` | Lamore Rock Show WebTV | Música | Nacional (BR) | `tv` | - |
| 795 | `ch_a67cf5ae21` | LiveXLive - Stirr | Música | Nacional (BR) | `tv` | - |
| 796 | `ch_f3332d83ae` | Mubeat / música coreana 3 | Música | Nacional (BR) | `tv` | - |
| 797 | `ch_68e05f9fd6` | People are awesome – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 798 | `ch_11f965bfe3` | Popular TV Cantabria | Música | Nacional (BR) | `tv` | - |
| 799 | `ch_12a7bede15` | QwestTV Jazz & Beyond - LG | Música | Nacional (BR) | `tv` | - |
| 800 | `ch_6aa0a75bcf` | Radio Bianconera TV | Música | Nacional (BR) | `tv` | - |
| 801 | `ch_2f61f8f6d7` | Radio Italia Tv | Música | Nacional (BR) | `tv` | Sim |
| 802 | `ch_3de023beaf` | Radio Kiss Kiss Italia TV | Música | Nacional (BR) | `tv` | - |
| 803 | `ch_be828ae993` | Radio Monte Kronio Tv (R.M.K.) | Música | Nacional (BR) | `tv` | - |
| 804 | `ch_57fbd086a6` | Radio Punto Zero Tv | Música | Nacional (BR) | `tv` | - |
| 805 | `ch_7c80d8c172` | Radio Radio Tv | Música | Nacional (BR) | `tv` | - |
| 806 | `ch_80e5f4be3d` | Radio Stereo 5 Tv | Música | Nacional (BR) | `tv` | - |
| 807 | `ch_f0619d3486` | Radio24 (Il Sole24Ore) | Música | Nacional (BR) | `tv` | - |
| 808 | `ch_79ef5bfba0` | Radio24-IlSole24OreTV | Música | Nacional (BR) | `tv` | - |
| 809 | `ch_022f45cc99` | Radio3i Tv | Música | Nacional (BR) | `tv` | - |
| 810 | `ch_0276a1bf56` | RadioMusica | Música | Nacional (BR) | `tv` | - |
| 811 | `ch_c6a5fea942` | Rock TV | Música | Nacional (BR) | `tv` | - |
| 812 | `ch_353ea3bdc7` | Screendreams by Invincible - Distro TV | Música | Nacional (BR) | `tv` | - |
| 813 | `ch_3653f15644` | SideWalks TV | Música | Internacional | `tv` | - |
| 814 | `ch_06e1f8850f` | Solive TV | Música | Nacional (BR) | `tv` | - |
| 815 | `ch_1a82928979` | Stingray 80s ~ Remember The 80s | Música | Nacional (BR) | `tv` | - |
| 816 | `ch_85a1b024e3` | Stingray Hot Country - Canadá | Música | Nacional (BR) | `tv` | - |
| 817 | `ch_a58198b15d` | Super! POP – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 818 | `ch_5a14f79637` | TV Clube | Música | Nacional (BR) | `tv` | - |
| 819 | `ch_d52484e5c9` | The Carol Burnett Show - Plex EUA | Música | Nacional (BR) | `tv` | - |
| 820 | `ch_0d011fe78c` | The Indie Beat | Música | Nacional (BR) | `tv` | - |
| 821 | `ch_78c35144a7` | Trace Latina | Música | Nacional (BR) | `tv` | - |
| 822 | `ch_b4d2fe0315` | Trace Urban | Música | Nacional (BR) | `tv` | Sim |
| 823 | `ch_8c6602d7d2` | Trailers From Hell | Música | Nacional (BR) | `tv` | - |
| 824 | `ch_daf478a843` | VH1+ Music Legends – Pluto TV - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 825 | `ch_f816c5ffcc` | VH1+ Rock! – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 826 | `ch_3a0e930543` | Volksmusik TV | Música | Nacional (BR) | `tv` | - |
| 827 | `ch_fe16d818b7` | Deluxe Lounge – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 828 | `ch_ffb119f1a7` | Jazz TV | Música | Nacional (BR) | `tv` | - |
| 829 | `ch_c9c7a9177e` | Pluto TV MTV Embarazada a los 16 | Música | Nacional (BR) | `tv` | - |
| 830 | `ch_283bd5006c` | RetroCrush | Música | Nacional (BR) | `tv` | - |
| 831 | `ch_b3848e441e` | Sony One Hits Action | Música | Nacional (BR) | `tv` | - |
| 832 | `ch_8be215698e` | Sony One Hits Comedie | Música | Nacional (BR) | `tv` | - |
| 833 | `ch_2df2b356d2` | Trace Toca | Música | Nacional (BR) | `tv` | - |
| 834 | `ch_26ccffe2d4` | UMTV | Música | Nacional (BR) | `tv` | - |
| 835 | `ch_afd32bc028` | VH1+ Back to 90's – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 836 | `ch_ce1cb6af1b` | VH1+ Canzoni Italiane – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 837 | `ch_c47557790c` | VH1+ Girl Power! – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 838 | `ch_2bdd03a0e0` | VH1+ Hip Hop & Rap – Pluto TV | Música | Nacional (BR) | `tv` | - |
| 839 | `ch_656643c2ce` | 30A Music | Música | Nacional (BR) | `tv` | - |
| 840 | `ch_99d25f136c` | Euro Indie Music Chart (New!) - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 841 | `ch_26bf53549d` | FILMBOX+ Hits | Música | Nacional (BR) | `tv` | - |
| 842 | `ch_fd4947163d` | First Music - Portugal (PT) | Música | Portugal (PT) | `tv` | Sim |
| 843 | `ch_855d8eaf6b` | Goldstar TV | Música | Nacional (BR) | `tv` | - |
| 844 | `ch_6a0c8196dd` | Kuriakos Music - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 845 | `ch_b7706260ce` | Live Music Replay - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 846 | `ch_b2128f8ed8` | MUSICA:Retro Tv | Música | Nacional (BR) | `tv` | - |
| 847 | `ch_46dba734a2` | Nativa | Música | Nacional (BR) | `tv` | - |
| 848 | `ch_346788d0e5` | ONE 1 | Música | Nacional (BR) | `tv` | - |
| 849 | `ch_acee895bdd` | ONE 4 | Música | Nacional (BR) | `tv` | - |
| 850 | `ch_e02beb7ec8` | RETRO MUSIC TV - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 851 | `ch_795485e454` | Radio NBC Milano Tv | Música | Nacional (BR) | `tv` | - |
| 852 | `ch_8db34df67c` | Retro TV | Música | Nacional (BR) | `tv` | Sim |
| 853 | `ch_91ffa3675b` | Retrô TV | Música | Nacional (BR) | `tv` | - |
| 854 | `ch_47af190e4a` | Steelbird Music | Música | Nacional (BR) | `tv` | - |
| 855 | `ch_bdf459546f` | White Channel | Música | Nacional (BR) | `tv` | - |
| 856 | `ch_6e20ec9828` | White Plains Community Media | Música | Nacional (BR) | `tv` | - |
| 857 | `ch_930692925d` | Cinemax Hits | Música | Nacional (BR) | `tv` | - |
| 858 | `ch_c13463eef4` | RETRO MUSIC - Portugal (PT) | Música | Portugal (PT) | `tv` | - |
| 859 | `ch_9276f4b1d1` | Alpha FM - Goiânia (GO) | Rádio | Goiânia (GO) | `radio` | - |
| 860 | `ch_45f079c995` | Clube FM 105.5 Brasília - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 861 | `ch_08a9bffaed` | Dumont FM 104.3 - São Paulo (SP) | Rádio | São Paulo (SP) | `radio` | - |
| 862 | `ch_b57fa7b259` | Metropolitana FM 98.5 - São Paulo (SP) | Rádio | São Paulo (SP) | `radio` | - |
| 863 | `ch_b4a138d3e9` | ON FM - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 864 | `ch_9d83376ee2` | Top FM 104.1 - São Paulo (SP) | Rádio | São Paulo (SP) | `radio` | - |
| 865 | `ch_4ad84b4fa0` | Beats Radio - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 866 | `ch_b92305775c` | Canais de Filmes & Séries - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 867 | `ch_93fd6664fc` | Documentários & Educação - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 868 | `ch_bcef420683` | Educação (geral) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 869 | `ch_b535debf0f` | Energia 97 - São Paulo (SP) | Rádio | São Paulo (SP) | `radio` | - |
| 870 | `ch_c9deeff918` | Música e Canais de Clips - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 871 | `ch_58f623cb98` | Radio Alfa Salerno - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 872 | `ch_64fb73ebc1` | Radio Italia Trend - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 873 | `ch_4273b727bc` | Radio Piterpan - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 874 | `ch_76caea5917` | Radio Ticino Channel - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 875 | `ch_2a5076e3ae` | Rádio Antena 1 94.7 - São Paulo (SP) | Rádio | São Paulo (SP) | `radio` | - |
| 876 | `ch_dcdfe71183` | SWR 3 Visual Radio - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 877 | `ch_5387e99f9d` | Trsp (Televisione Radio San Pietro) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 878 | `ch_15945a72fe` | Angola (Lista Completa) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 879 | `ch_52685e3c4a` | Azahares Radio Multimedia - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 880 | `ch_78c6f21643` | Brasil (Lista Completa) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 881 | `ch_ed2d50aae2` | Canais Alemanha - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 882 | `ch_835b8237d5` | Canais EUA (abertos) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 883 | `ch_ce5ba19759` | Canais Espanha - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 884 | `ch_1aec794010` | Canais França - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 885 | `ch_9401e3b3d7` | Canais Kids / Infantil - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 886 | `ch_71adaab1e2` | Canais de Desportos - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 887 | `ch_dcb1767f60` | Canais de Notícias - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 888 | `ch_c36b5a234b` | Catve FM - Cascavel (PR) | Rádio | Cascavel (PR) | `radio` | - |
| 889 | `ch_601cfd4bf5` | Entretenimento geral - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 890 | `ch_5632219678` | IPTV-ORG - Categories - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 891 | `ch_791352b61e` | IPTV-ORG - Colombia (country) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 892 | `ch_3cd97050ab` | IPTV-ORG - Global (index) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 893 | `ch_f43b8e7575` | IPTV-ORG - Spanish language - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 894 | `ch_f5f3f2c6e7` | Más FM 95.9 - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 895 | `ch_01b833cf1c` | Portugal (Lista Completa) - Portugal (PT) | Rádio | Portugal (PT) | `radio` | - |
| 896 | `ch_fce97e81e6` | Português (todos os países lusófonos) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 897 | `ch_b66974f0b8` | RTL Super - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 898 | `ch_050739504c` | Radio Realpolitik - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 899 | `ch_6e2974b23d` | Radio UP - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 900 | `ch_8bacdcd7b6` | Viagem & Lifestyle - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 901 | `ch_b71e5583fb` | COSTA RICA:Radio 88 Stereo - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 902 | `ch_58de42e027` | Estudio Tupi 96.5 FM - Rio de Janeiro (RJ) | Rádio | Rio de Janeiro (RJ) | `radio` | - |
| 903 | `ch_3deee653c8` | FM OK (89.3 FM Antofagasta) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 904 | `ch_54d84c0ffb` | Omroep Brabant Radio - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 905 | `ch_4644e4401a` | Portugal Radio Amalia 92 FM - Fados - Portugal (PT) | Rádio | Portugal (PT) | `radio` | - |
| 906 | `ch_27e9feaeb2` | Portugal Radio Renascença - Portugal (PT) | Rádio | Portugal (PT) | `radio` | - |
| 907 | `ch_2ed5003a01` | Portugal Radio TSF - Portugal (PT) | Rádio | Portugal (PT) | `radio` | - |
| 908 | `ch_1e68c68ccf` | Portugal Radio Ultra FM* - Portugal (PT) | Rádio | Portugal (PT) | `radio` | - |
| 909 | `ch_07037562b8` | Radio 51 Lombardia - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 910 | `ch_c74c65c679` | Radio Galaxia (Online) - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 911 | `ch_05106469b9` | Radio Napoli Emme - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 912 | `ch_699763cafa` | Radio Number One - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 913 | `ch_75df2cf7fb` | Reload Radio - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 914 | `ch_62a4eb2e2f` | Tomorrowland Radio - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 915 | `ch_348c063483` | RFI - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 916 | `ch_baed4f164b` | ~ 24/7 PLUTO TV ~ - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 917 | `ch_a9580055ad` | ~ Adult Swim ~ - Nacional (BR) | Rádio | Nacional (BR) | `radio` | - |
| 918 | `ch_e8c80e38b5` | 1001 Noites Novelas | Variedades | Nacional (BR) | `tv` | - |
| 919 | `ch_ce272ec3f0` | AWTV | Variedades | Nacional (BR) | `tv` | - |
| 920 | `ch_00b3bc19ae` | Boas Novas | Variedades | Nacional (BR) | `tv` | - |
| 921 | `ch_1316db8cc1` | CGTN Documentary | Variedades | Nacional (BR) | `tv` | - |
| 922 | `ch_e23ca35243` | Comedy Central Brasil | Variedades | Nacional (BR) | `tv` | - |
| 923 | `ch_996896ecae` | Despertar TV | Variedades | Nacional (BR) | `tv` | - |
| 924 | `ch_0d0baefeed` | Discovery Channel | Variedades | Nacional (BR) | `tv` | - |
| 925 | `ch_4d0529f276` | Dog the Bounty Hunter UK | Variedades | Nacional (BR) | `tv` | - |
| 926 | `ch_6b740069eb` | ENT Comedy | Variedades | Nacional (BR) | `tv` | - |
| 927 | `ch_79165b97b0` | EWTN | Variedades | Nacional (BR) | `tv` | - |
| 928 | `ch_e880593420` | FailArmy | Variedades | Nacional (BR) | `tv` | - |
| 929 | `ch_000bb0f3d6` | Fonte TV | Variedades | Nacional (BR) | `tv` | - |
| 930 | `ch_6e0272aa28` | Frequence Novelas | Variedades | Nacional (BR) | `tv` | - |
| 931 | `ch_efa555f969` | Fun Roads TV | Variedades | Nacional (BR) | `tv` | - |
| 932 | `ch_78d95be55f` | Homes Under Hammer | Variedades | Nacional (BR) | `tv` | - |
| 933 | `ch_8ceeae908a` | Kuriakos TV | Variedades | Nacional (BR) | `tv` | - |
| 934 | `ch_2e5736da8a` | MTA1 World | Variedades | Nacional (BR) | `tv` | - |
| 935 | `ch_e676a511e9` | MasterChef | Variedades | Nacional (BR) | `tv` | - |
| 936 | `ch_db9f80a90c` | Mr. Bean Series | Variedades | Nacional (BR) | `tv` | - |
| 937 | `ch_0797c597ef` | Plenitude TV | Variedades | Nacional (BR) | `tv` | - |
| 938 | `ch_d932233ce8` | Pluto TV Misterios | Variedades | Nacional (BR) | `tv` | - |
| 939 | `ch_8194e273d3` | RIT TV | Variedades | Nacional (BR) | `tv` | - |
| 940 | `ch_e1ea155c09` | Rai World Premium | Variedades | Nacional (BR) | `tv` | - |
| 941 | `ch_5fd91f9239` | Rakuten Documentários - português e inglês | Variedades | Nacional (BR) | `tv` | - |
| 942 | `ch_f1b715391d` | Spirit Tv | Variedades | Nacional (BR) | `tv` | - |
| 943 | `ch_b4d519b620` | TV+Pet Brasil | Variedades | Nacional (BR) | `tv` | - |
| 944 | `ch_468e563984` | The Pet Collective | Variedades | Nacional (BR) | `tv` | Sim |
| 945 | `ch_db4f8f8c04` | This Old House | Variedades | Nacional (BR) | `tv` | - |
| 946 | `ch_2658ab68c1` | True Crime | Variedades | Nacional (BR) | `tv` | - |
| 947 | `ch_65c3015fa8` | Wild Earth Safári Ao Vivo (HTTPS Nuvem) | Variedades | Nacional (BR) | `tv` | - |
| 948 | `ch_4482ee8159` | #Riccanza – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 949 | `ch_c95043cb44` | 081 SOUTH PARK | Variedades | Nacional (BR) | `tv` | - |
| 950 | `ch_9810235b35` | 16 anni e incinta – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 951 | `ch_77d61dff32` | 30A TV | Variedades | Nacional (BR) | `tv` | Sim |
| 952 | `ch_9870d1ddfa` | 8 MTY | Variedades | Nacional (BR) | `tv` | - |
| 953 | `ch_8688268bbb` | 8 канал - Rússia | Variedades | Nacional (BR) | `tv` | - |
| 954 | `ch_0df8edb4b4` | :24 | Variedades | Nacional (BR) | `tv` | Sim |
| 955 | `ch_cd37d63408` | ABC 7 | Variedades | Nacional (BR) | `tv` | - |
| 956 | `ch_b98c3cbbda` | ADB TV | Variedades | Nacional (BR) | `tv` | - |
| 957 | `ch_1b9fcec732` | AFV Family / link 2 | Variedades | Nacional (BR) | `tv` | - |
| 958 | `ch_23d85f3ab5` | ARD-alpha | Variedades | Nacional (BR) | `tv` | Sim |
| 959 | `ch_5b914bbfa9` | ARGENTINA:America | Variedades | Nacional (BR) | `tv` | - |
| 960 | `ch_533523bfd3` | AWE Encore | Variedades | Internacional | `tv` | - |
| 961 | `ch_07c7165430` | AWE Encore - TCL | Variedades | Nacional (BR) | `tv` | - |
| 962 | `ch_11a5b38038` | AWE Encore - Vizio | Variedades | Nacional (BR) | `tv` | - |
| 963 | `ch_445fc2fd2d` | AccuWeather NOW | Variedades | Nacional (BR) | `tv` | - |
| 964 | `ch_6aecfa6803` | Affare Fatto – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 965 | `ch_86dd4d1f19` | Aflam | Variedades | Nacional (BR) | `tv` | - |
| 966 | `ch_de37c7f719` | Afroland TV | Variedades | Nacional (BR) | `tv` | - |
| 967 | `ch_6526779aa8` | Al Rayyan | Variedades | Nacional (BR) | `tv` | - |
| 968 | `ch_6d6f39c420` | Al Rayyan Old TV | Variedades | Nacional (BR) | `tv` | - |
| 969 | `ch_446de92ce2` | Alex Berlin | Variedades | Nacional (BR) | `tv` | - |
| 970 | `ch_5571baf02c` | America TV | Variedades | Nacional (BR) | `tv` | - |
| 971 | `ch_f7124a1bd0` | Ameritrade | Variedades | Internacional | `tv` | - |
| 972 | `ch_2eb3cdf530` | Andromeda – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 973 | `ch_c35ff9c27e` | Angry Birds - TG | Variedades | Nacional (BR) | `tv` | - |
| 974 | `ch_d75ffe60d2` | Angry Birds / TG 3 | Variedades | Nacional (BR) | `tv` | - |
| 975 | `ch_72a606e65f` | Antiques Roadshow UK | Variedades | Nacional (BR) | `tv` | - |
| 976 | `ch_91a57ca825` | Argentinísima Satelital (540p) | Variedades | Nacional (BR) | `tv` | - |
| 977 | `ch_4169c4d82b` | Arte Investimenti Tv | Variedades | Nacional (BR) | `tv` | - |
| 978 | `ch_a898e5697a` | Artflix - Películas Clásicas (ES) - Espírito Santo (ES) | Variedades | Espírito Santo (ES) | `tv` | - |
| 979 | `ch_8b64e9af25` | Aurora Arte | Variedades | Nacional (BR) | `tv` | - |
| 980 | `ch_8a8ad51216` | Aurora Arte (New!) | Variedades | Nacional (BR) | `tv` | - |
| 981 | `ch_3fb4481a3c` | Autostop per il Cielo | Variedades | Nacional (BR) | `tv` | - |
| 982 | `ch_ce244b7170` | Autostop per il cielo – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 983 | `ch_5c64768583` | Avatar – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 984 | `ch_5939a88458` | BBC Food | Variedades | Nacional (BR) | `tv` | - |
| 985 | `ch_bf821a9445` | BBC Home | Variedades | Nacional (BR) | `tv` | - |
| 986 | `ch_6906f39ef1` | BR Fernsehen | Variedades | Nacional (BR) | `tv` | - |
| 987 | `ch_fb27c578b0` | BVC | Variedades | Nacional (BR) | `tv` | - |
| 988 | `ch_279e4af690` | Bab Al Hara | Variedades | Nacional (BR) | `tv` | - |
| 989 | `ch_f09642170b` | Botflix TV | Variedades | Nacional (BR) | `tv` | - |
| 990 | `ch_30f848cc5a` | Brat TV | Variedades | Internacional | `tv` | - |
| 991 | `ch_da8314d392` | Brindiamo! | Variedades | Nacional (BR) | `tv` | - |
| 992 | `ch_6126d60a5d` | CANAL 22.2 | Variedades | Nacional (BR) | `tv` | Sim |
| 993 | `ch_a1579324de` | CANAL ONCE | Variedades | Nacional (BR) | `tv` | - |
| 994 | `ch_2f9581dbdf` | CANANGA TV | Variedades | Nacional (BR) | `tv` | - |
| 995 | `ch_d7bb7c2e53` | CBS 8 San Diego | Variedades | Nacional (BR) | `tv` | - |
| 996 | `ch_f239c6f204` | CGTN | Variedades | Nacional (BR) | `tv` | - |
| 997 | `ch_9b4d065986` | CR - coto brus tv | Variedades | Nacional (BR) | `tv` | - |
| 998 | `ch_cfa9084077` | CVN TV | Variedades | Nacional (BR) | `tv` | - |
| 999 | `ch_5bc7381ac3` | Cable Imagen Armstrong (540p) | Variedades | Nacional (BR) | `tv` | - |
| 1000 | `ch_0a398f66eb` | Canal 21 TV | Variedades | Nacional (BR) | `tv` | - |
| 1001 | `ch_cf1a791f3a` | Canal 25 Jundiaí (404p) | Variedades | Nacional (BR) | `tv` | - |
| 1002 | `ch_74d2110d7a` | Canal 26 | Variedades | Nacional (BR) | `tv` | - |
| 1003 | `ch_a611385636` | Canal 4 Posadas | Variedades | Nacional (BR) | `tv` | - |
| 1004 | `ch_da7226eb0a` | Canal 4 Villa Dolores | Variedades | Nacional (BR) | `tv` | - |
| 1005 | `ch_9ec678c732` | Canal 5 Santa Fe | Variedades | Nacional (BR) | `tv` | - |
| 1006 | `ch_accdfb0830` | Canal 6 Posadas | Variedades | Nacional (BR) | `tv` | - |
| 1007 | `ch_0994d8940c` | Canal 7 Jujuy | Variedades | Nacional (BR) | `tv` | - |
| 1008 | `ch_04013a0e87` | Canal 7 Salta | Variedades | Nacional (BR) | `tv` | - |
| 1009 | `ch_6c541010d3` | Canal 7 Santiago del Estero | Variedades | Nacional (BR) | `tv` | - |
| 1010 | `ch_adc5b3d82f` | Canal 79 La Costa | Variedades | Nacional (BR) | `tv` | - |
| 1011 | `ch_379a70b519` | Canal 79 Mar del Plata | Variedades | Nacional (BR) | `tv` | - |
| 1012 | `ch_22d83b88ab` | Canal 79 Puan | Variedades | Nacional (BR) | `tv` | - |
| 1013 | `ch_f3e88ccfbe` | Canal 79 Santa Clara del Mar | Variedades | Nacional (BR) | `tv` | - |
| 1014 | `ch_dca3443f96` | Canal 9 Link | Variedades | Nacional (BR) | `tv` | - |
| 1015 | `ch_27aa78dea1` | Canal 99 Miramar | Variedades | Nacional (BR) | `tv` | - |
| 1016 | `ch_d99378e7b5` | Canal Onza TV | Variedades | Nacional (BR) | `tv` | - |
| 1017 | `ch_1234c14333` | Canal Provincial | Variedades | Nacional (BR) | `tv` | - |
| 1018 | `ch_79bf34876c` | Canal Pulpo TV | Variedades | Nacional (BR) | `tv` | - |
| 1019 | `ch_84e8effb35` | Canal Santa María | Variedades | Nacional (BR) | `tv` | - |
| 1020 | `ch_c897098e44` | Canal TDC | Variedades | Nacional (BR) | `tv` | - |
| 1021 | `ch_a4759c7399` | Canal Universidad | Variedades | Nacional (BR) | `tv` | - |
| 1022 | `ch_b701a1033c` | Canal das crianças | Variedades | Nacional (BR) | `tv` | - |
| 1023 | `ch_01cc17f5f8` | Canale 2 Altamura | Variedades | Nacional (BR) | `tv` | - |
| 1024 | `ch_9e2470d2b8` | Canale 8 Campania | Variedades | Nacional (BR) | `tv` | - |
| 1025 | `ch_89726ae736` | Car Chase – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1026 | `ch_6cad179cfe` | Car City Adventures | Variedades | Nacional (BR) | `tv` | - |
| 1027 | `ch_418ad384f2` | Case Pazzesche – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1028 | `ch_05a10786c9` | Catamarca TV | Variedades | Nacional (BR) | `tv` | - |
| 1029 | `ch_3474bb5f81` | Catfish – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1030 | `ch_f260461aa5` | Celta TV | Variedades | Nacional (BR) | `tv` | - |
| 1031 | `ch_16ff519e29` | Chaco TV | Variedades | Nacional (BR) | `tv` | - |
| 1032 | `ch_aa16d11f09` | Choppertown / link 3 | Variedades | Nacional (BR) | `tv` | - |
| 1033 | `ch_83cfb52e79` | Christmas – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1034 | `ch_ff82b4b56e` | Circle | Variedades | Internacional | `tv` | - |
| 1035 | `ch_11d4528485` | Cittaceleste Tv | Variedades | Nacional (BR) | `tv` | - |
| 1036 | `ch_ae7b0c4bf7` | Consulenze illegali – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1037 | `ch_c12fba0792` | Cooking Panda / link 4 | Variedades | Nacional (BR) | `tv` | - |
| 1038 | `ch_7f50b50faf` | Cooking Panda / link 7 | Variedades | Nacional (BR) | `tv` | - |
| 1039 | `ch_c0a77f4cfb` | Cool TV | Variedades | Nacional (BR) | `tv` | - |
| 1040 | `ch_a10f5439a3` | Corrientes TV | Variedades | Nacional (BR) | `tv` | - |
| 1041 | `ch_362d1c6e45` | Crime – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1042 | `ch_6167b4dc2d` | Cucina – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1043 | `ch_8234cb7c11` | Cumbia Mix | Variedades | Nacional (BR) | `tv` | - |
| 1044 | `ch_8ed62b7b4c` | DeltaTV | Variedades | Nacional (BR) | `tv` | - |
| 1045 | `ch_791c636c5b` | Doctor Who – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1046 | `ch_1c9dec57f9` | Documentari – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1047 | `ch_53ce797da0` | Don't Tell The Bride - Pluto TV Reino Unido | Variedades | Nacional (BR) | `tv` | - |
| 1048 | `ch_5f51f4a47e` | Due Fantagenitori – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1049 | `ch_14f38e0500` | E'live Brescia Tv | Variedades | Nacional (BR) | `tv` | - |
| 1050 | `ch_91937c01fc` | EGY MBC Masr | Variedades | Nacional (BR) | `tv` | - |
| 1051 | `ch_f1fbc98674` | EWTN España | Variedades | Nacional (BR) | `tv` | - |
| 1052 | `ch_5d87a37b51` | EWTN España EN | Variedades | Nacional (BR) | `tv` | - |
| 1053 | `ch_406e021585` | East is East – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1054 | `ch_ef5f554263` | EbS | Variedades | Nacional (BR) | `tv` | Sim |
| 1055 | `ch_adcda1a5af` | EchtJetzt TV | Variedades | Nacional (BR) | `tv` | - |
| 1056 | `ch_9b44190e15` | Emotion L | Variedades | Nacional (BR) | `tv` | - |
| 1057 | `ch_8e9781572b` | EnerGeek | Variedades | Nacional (BR) | `tv` | - |
| 1058 | `ch_6beef93f76` | EnerGeek FAN | Variedades | Nacional (BR) | `tv` | - |
| 1059 | `ch_1ad4bf7f81` | Etna Espresso Channel | Variedades | Nacional (BR) | `tv` | - |
| 1060 | `ch_d0f5ce2bf4` | Ex on the beach – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1061 | `ch_aba860dc17` | Fail army – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1062 | `ch_b1a43b7fb4` | Famatv | Variedades | Nacional (BR) | `tv` | - |
| 1063 | `ch_436767ff9a` | Film Azione – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1064 | `ch_69c5712653` | Film Classici – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1065 | `ch_a6f20a1fd7` | Film Commedia – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1066 | `ch_c0cc7a9882` | Film Romantici – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1067 | `ch_f20b1e7332` | Film – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1068 | `ch_3ae5637e75` | Fireplace – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1069 | `ch_53ee3c091b` | First Channel | Variedades | Nacional (BR) | `tv` | - |
| 1070 | `ch_088581772c` | Folk TV | Variedades | Nacional (BR) | `tv` | - |
| 1071 | `ch_0c82cab7ce` | Folketinget TV | Variedades | Nacional (BR) | `tv` | - |
| 1072 | `ch_087ac4a3a7` | Food Network | Variedades | Nacional (BR) | `tv` | - |
| 1073 | `ch_fd82915610` | Forensic Files – Pluto TV - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1074 | `ch_6489b58d82` | Formula (New!) | Variedades | Nacional (BR) | `tv` | - |
| 1075 | `ch_c22b64a712` | FrightFlix | Variedades | Nacional (BR) | `tv` | - |
| 1076 | `ch_ac755b2e3b` | FrontDoor | Variedades | Nacional (BR) | `tv` | - |
| 1077 | `ch_1b797875ff` | Gambero Rosso | Variedades | Nacional (BR) | `tv` | - |
| 1078 | `ch_b45d011ac6` | Geordie Shore – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1079 | `ch_05b674f19f` | Gold Tv | Variedades | Nacional (BR) | `tv` | - |
| 1080 | `ch_2ea6d9c6c6` | Gross Out TV | Variedades | Nacional (BR) | `tv` | - |
| 1081 | `ch_bcd950298c` | Hard Knocks | Variedades | Nacional (BR) | `tv` | - |
| 1082 | `ch_985c67304f` | Hell's Kitchen | Variedades | Nacional (BR) | `tv` | - |
| 1083 | `ch_cd1d26d192` | House of Docs – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1084 | `ch_3a4f924c08` | INSTITUCIONAL TV | Variedades | Nacional (BR) | `tv` | - |
| 1085 | `ch_34fd391ad5` | Il Testimone – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1086 | `ch_e2e3006d4f` | Il banco dei pugni – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1087 | `ch_85ed85f060` | Inazuma Eleven – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1088 | `ch_6b22caab72` | India Today | Variedades | Nacional (BR) | `tv` | - |
| 1089 | `ch_cc35833050` | Indywood TV | Variedades | Nacional (BR) | `tv` | - |
| 1090 | `ch_9034299211` | Jenny Live - espanhol e inglês | Variedades | Nacional (BR) | `tv` | - |
| 1091 | `ch_1b941ff277` | Jersey Shore – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1092 | `ch_ccb1dea220` | Just for laughs – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1093 | `ch_fbcbb3a723` | KCM India | Variedades | Nacional (BR) | `tv` | - |
| 1094 | `ch_ae2d5f5b8d` | KK TV | Variedades | Nacional (BR) | `tv` | - |
| 1095 | `ch_11ae1db7a4` | Kpop Mix | Variedades | Nacional (BR) | `tv` | - |
| 1096 | `ch_17c0823b9c` | L!ke | Variedades | Nacional (BR) | `tv` | - |
| 1097 | `ch_8caa6ab277` | La 1 Canarias | Variedades | Nacional (BR) | `tv` | - |
| 1098 | `ch_50c2976208` | La 2 (Canarias) | Variedades | Nacional (BR) | `tv` | - |
| 1099 | `ch_c621c9ed3f` | La Nuova Tv | Variedades | Nacional (BR) | `tv` | - |
| 1100 | `ch_4f93c36032` | La Tenda Tv | Variedades | Nacional (BR) | `tv` | - |
| 1101 | `ch_938865a677` | Lacrosse TV | Variedades | Nacional (BR) | `tv` | - |
| 1102 | `ch_36a834e067` | Le sorelle mcleod – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1103 | `ch_58d4d3e973` | Le vite degli altri – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1104 | `ch_a3c12f5b9f` | MBC Bollywood | Variedades | Nacional (BR) | `tv` | - |
| 1105 | `ch_d809960433` | MY TIME MÉXICO - MX | Variedades | Nacional (BR) | `tv` | - |
| 1106 | `ch_831629d296` | MacGyver – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1107 | `ch_25e131a9f6` | Made – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1108 | `ch_43a9cf4d11` | Mai dire sì – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1109 | `ch_c71dae7e9b` | Mana Igreja Online | Variedades | Nacional (BR) | `tv` | - |
| 1110 | `ch_1f39aca2bc` | Maraya | Variedades | Nacional (BR) | `tv` | - |
| 1111 | `ch_b067070841` | Maria Vision Italia | Variedades | Nacional (BR) | `tv` | - |
| 1112 | `ch_8d542fe80b` | Mediaset Italia - America | Variedades | Nacional (BR) | `tv` | - |
| 1113 | `ch_c32412f67a` | Mediaset Italia - Australia e Asia | Variedades | Nacional (BR) | `tv` | - |
| 1114 | `ch_e041e2eda7` | Mediaset Italia - Europa e Africa | Variedades | Nacional (BR) | `tv` | - |
| 1115 | `ch_53a3426e65` | Metro TV | Variedades | Nacional (BR) | `tv` | - |
| 1116 | `ch_d979544803` | Misiones Cuatro | Variedades | Nacional (BR) | `tv` | - |
| 1117 | `ch_eb03c1e3e5` | Monster Jam – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1118 | `ch_885f7023bb` | Mutant X – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1119 | `ch_14dae2d28d` | Muzangala TV | Variedades | Nacional (BR) | `tv` | - |
| 1120 | `ch_d106b3bc0f` | NDR Fernsehen International | Variedades | Nacional (BR) | `tv` | - |
| 1121 | `ch_1b3c2f4fb3` | NICROVISION | Variedades | Nacional (BR) | `tv` | - |
| 1122 | `ch_7d6b86b032` | Natura – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1123 | `ch_da68a1e9f9` | Naturescape – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1124 | `ch_13afe202ef` | Niederbayern TV | Variedades | Nacional (BR) | `tv` | - |
| 1125 | `ch_ea0ecdb38b` | Notele | Variedades | Nacional (BR) | `tv` | - |
| 1126 | `ch_ad177ed57a` | Notélé - Bélgica | Variedades | Nacional (BR) | `tv` | - |
| 1127 | `ch_fcff103c3d` | Novelissima | Variedades | Nacional (BR) | `tv` | - |
| 1128 | `ch_6635ab6fb1` | NumberOne Turquía | Variedades | Nacional (BR) | `tv` | - |
| 1129 | `ch_f22ad21794` | OAN Opinion | Variedades | Internacional | `tv` | - |
| 1130 | `ch_c20b749b22` | OAN Opinion / EUA 2 | Variedades | Internacional | `tv` | - |
| 1131 | `ch_c91a278440` | ONDA DIGITAL | Variedades | Nacional (BR) | `tv` | - |
| 1132 | `ch_b04ab4b7b4` | Once - México | Variedades | Nacional (BR) | `tv` | - |
| 1133 | `ch_6d34fd1c08` | PIERA TV | Variedades | Nacional (BR) | `tv` | - |
| 1134 | `ch_2a430c03a4` | PORTO CANAL | Variedades | Nacional (BR) | `tv` | - |
| 1135 | `ch_5778fe4aab` | PUNTO 3 | Variedades | Nacional (BR) | `tv` | - |
| 1136 | `ch_f2732241ed` | Padre Pio Tv | Variedades | Nacional (BR) | `tv` | - |
| 1137 | `ch_15de15875f` | Parole di Vita | Variedades | Nacional (BR) | `tv` | - |
| 1138 | `ch_91258c450c` | Pimp My Ride – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1139 | `ch_d62069dbf7` | Placid | Variedades | Nacional (BR) | `tv` | - |
| 1140 | `ch_d7b096485e` | Pluto TV Cucina | Variedades | Nacional (BR) | `tv` | - |
| 1141 | `ch_7d4cfe142a` | Pluto TV EN DIRECTO EN VIVO | Variedades | Nacional (BR) | `tv` | - |
| 1142 | `ch_0a38a709eb` | Pluto TV PlutoTV | Variedades | Nacional (BR) | `tv` | - |
| 1143 | `ch_832f611c45` | Pluto TV Teen Stars | Variedades | Nacional (BR) | `tv` | - |
| 1144 | `ch_4de5f46020` | Power Max Radio TV | Variedades | Nacional (BR) | `tv` | - |
| 1145 | `ch_5ee63c6775` | Primocanale | Variedades | Nacional (BR) | `tv` | - |
| 1146 | `ch_d11a995fae` | Punt 3 Vall Uixó | Variedades | Nacional (BR) | `tv` | - |
| 1147 | `ch_a1bda06ede` | QAT Qatar Television | Variedades | Nacional (BR) | `tv` | - |
| 1148 | `ch_9d44e5f047` | QVC | Variedades | Nacional (BR) | `tv` | - |
| 1149 | `ch_192097d50d` | RCG TV | Variedades | Nacional (BR) | `tv` | - |
| 1150 | `ch_8226abd764` | RCN Más | Variedades | Nacional (BR) | `tv` | - |
| 1151 | `ch_462338e1d6` | RT DE | Variedades | Nacional (BR) | `tv` | - |
| 1152 | `ch_b45296b124` | RT Documentary English Ⓖ | Variedades | Nacional (BR) | `tv` | - |
| 1153 | `ch_1db6de65ae` | RT Español Ⓖ | Variedades | Nacional (BR) | `tv` | - |
| 1154 | `ch_daac506d53` | RT en Español | Variedades | Nacional (BR) | `tv` | - |
| 1155 | `ch_80eaac39bd` | RT العربية | Variedades | Nacional (BR) | `tv` | - |
| 1156 | `ch_9df4823161` | RTC Quarta Rete | Variedades | Nacional (BR) | `tv` | - |
| 1157 | `ch_3f8391c186` | RTP Açores Portugal - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1158 | `ch_3d0bdbebae` | RTP Madeira Ⓢ - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1159 | `ch_dc89c77da9` | RTP Memória - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1160 | `ch_c6e2c9428f` | RTS 2 | Variedades | Nacional (BR) | `tv` | - |
| 1161 | `ch_c8763492ec` | RUN:TIME ACCIÓN - ESP | Variedades | Nacional (BR) | `tv` | - |
| 1162 | `ch_8308579b2e` | RUN:TIME CLÁSICOS - ESP | Variedades | Nacional (BR) | `tv` | - |
| 1163 | `ch_e1d3a3147a` | RUN:TIME COMEDIA - ESP | Variedades | Nacional (BR) | `tv` | - |
| 1164 | `ch_071c17dae0` | RUN:TIME CRIMEN - ESP | Variedades | Nacional (BR) | `tv` | - |
| 1165 | `ch_45a351e0c4` | RUN:TIME TRASH - ESP | Variedades | Nacional (BR) | `tv` | - |
| 1166 | `ch_9eb14ae937` | Radio Conexion Web TV | Variedades | Nacional (BR) | `tv` | - |
| 1167 | `ch_dbfcb282f6` | Rai Italia Asia e Australia | Variedades | Nacional (BR) | `tv` | - |
| 1168 | `ch_937081c3ad` | Rai Italia Europa e Africa | Variedades | Nacional (BR) | `tv` | - |
| 1169 | `ch_cd238b09ad` | Rai Italia Nord America | Variedades | Nacional (BR) | `tv` | - |
| 1170 | `ch_bd78d362b2` | Rai Italia Sud America | Variedades | Nacional (BR) | `tv` | - |
| 1171 | `ch_e1ed8ff083` | Real life – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1172 | `ch_3a897c80db` | Reality – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1173 | `ch_4dd7dce166` | Renegade – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1174 | `ch_40c41c61a2` | Revry 3 / link 2 | Variedades | Nacional (BR) | `tv` | - |
| 1175 | `ch_c62764d306` | Revry 3 / link 5 | Variedades | Nacional (BR) | `tv` | - |
| 1176 | `ch_c3bba45c09` | Revry LatinX | Variedades | Internacional | `tv` | - |
| 1177 | `ch_872476c3d7` | Revry / link 2 | Variedades | Nacional (BR) | `tv` | - |
| 1178 | `ch_946750be6c` | Ridiculousness – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1179 | `ch_f50d05a312` | Robot Wars by MECH+ – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1180 | `ch_fea6f7b726` | Rossini Tv | Variedades | Nacional (BR) | `tv` | - |
| 1181 | `ch_53eeb6089d` | Run Time Ana y los 7 | Variedades | Nacional (BR) | `tv` | - |
| 1182 | `ch_24a047016b` | Run Time Clasicos | Variedades | Nacional (BR) | `tv` | - |
| 1183 | `ch_0f3c72b18b` | Run Time Crimen | Variedades | Nacional (BR) | `tv` | - |
| 1184 | `ch_e174af6d96` | Run Time Curro Jiménez | Variedades | Nacional (BR) | `tv` | - |
| 1185 | `ch_dcd676d9a5` | SHOUT | Variedades | Nacional (BR) | `tv` | - |
| 1186 | `ch_43e131738c` | SKWAD | Variedades | Nacional (BR) | `tv` | - |
| 1187 | `ch_e9d2a0ebc7` | SKWAD 2 | Variedades | Nacional (BR) | `tv` | - |
| 1188 | `ch_b33697f7e1` | SKWAD 3 | Variedades | Nacional (BR) | `tv` | - |
| 1189 | `ch_69484b3ddb` | SKWAD 4 | Variedades | Nacional (BR) | `tv` | - |
| 1190 | `ch_a8f5ce80ca` | SKWAD 6 | Variedades | Nacional (BR) | `tv` | - |
| 1191 | `ch_84242385a0` | SKWAD 7 | Variedades | Nacional (BR) | `tv` | - |
| 1192 | `ch_254229ed6e` | SKWAD 8 | Variedades | Nacional (BR) | `tv` | - |
| 1193 | `ch_207ffcf0ba` | Sanctuary – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1194 | `ch_edf2c19813` | Scherzi e risate – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1195 | `ch_c7266d9a47` | ScreamIN | Variedades | Nacional (BR) | `tv` | - |
| 1196 | `ch_441144c7b4` | Senato TV | Variedades | Nacional (BR) | `tv` | - |
| 1197 | `ch_ee9fcc70fc` | Settimo Cielo – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1198 | `ch_30dee94b34` | Shef | Variedades | Nacional (BR) | `tv` | - |
| 1199 | `ch_2eca2026ba` | Sicardi TV | Variedades | Nacional (BR) | `tv` | - |
| 1200 | `ch_dc41c3d1b3` | Skoraya pomoshch | Variedades | Nacional (BR) | `tv` | - |
| 1201 | `ch_96d9ad2a5e` | Smotrim 100% Klassika | Variedades | Nacional (BR) | `tv` | - |
| 1202 | `ch_1268a8dd06` | Sonic TV | Variedades | Nacional (BR) | `tv` | - |
| 1203 | `ch_fead9611f0` | Sophia & Co." group-title="Rakuten Tv",Marcello, Sophia & Co. | Variedades | Nacional (BR) | `tv` | - |
| 1204 | `ch_b38810ab6b` | South Park – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1205 | `ch_fa82e5890a` | South Station | Variedades | Nacional (BR) | `tv` | - |
| 1206 | `ch_97d146b72f` | Spike Adventura | Variedades | Nacional (BR) | `tv` | - |
| 1207 | `ch_bde0a12205` | Squadra Speciale Cobra 11 – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1208 | `ch_95585cd772` | Star Family | Variedades | Nacional (BR) | `tv` | - |
| 1209 | `ch_74db419d5d` | Storia – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1210 | `ch_412c321c57` | Studio 100 | Variedades | Nacional (BR) | `tv` | - |
| 1211 | `ch_78a2b33436` | Sundskanalen | Variedades | Nacional (BR) | `tv` | - |
| 1212 | `ch_720bf34217` | Super J Tv | Variedades | Nacional (BR) | `tv` | - |
| 1213 | `ch_4d557c29b4` | Super Six | Variedades | Nacional (BR) | `tv` | - |
| 1214 | `ch_fffb49a9b2` | Super! Brothers and Sisters – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1215 | `ch_5d808ca7d4` | Super! Gaming – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1216 | `ch_a046deaec8` | Super! Girl Power – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1217 | `ch_dbfd292735` | Super! Icarly – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1218 | `ch_6e03b5d0fa` | Super! Intervallo – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1219 | `ch_0684a2bb6c` | Super! Risate – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1220 | `ch_46177ab20f` | Super! Rugrats – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1221 | `ch_a0cd1c530d` | Super! Spongebob – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1222 | `ch_d1c9061069` | Super! Spyders – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1223 | `ch_2ada93538e` | Super! Star – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1224 | `ch_d81a31febb` | Super! Victorious – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1225 | `ch_7cf9b0273e` | Super! Zoey 101 – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1226 | `ch_75985f1d5b` | TBN España | Variedades | Nacional (BR) | `tv` | - |
| 1227 | `ch_c429925d6f` | TELEMUNDO NOVELAS | Variedades | Nacional (BR) | `tv` | - |
| 1228 | `ch_06164e81ad` | TELEVISA | Variedades | Nacional (BR) | `tv` | - |
| 1229 | `ch_25b85abded` | TIV Television | Variedades | Nacional (BR) | `tv` | - |
| 1230 | `ch_0eb4cad4e7` | TRT 1 | Variedades | Nacional (BR) | `tv` | - |
| 1231 | `ch_f788289f4d` | TRT 2 Ⓖ | Variedades | Nacional (BR) | `tv` | - |
| 1232 | `ch_7345945d74` | TRT Avaz | Variedades | Nacional (BR) | `tv` | - |
| 1233 | `ch_f3a5c1fb72` | TRT EBA Lise | Variedades | Nacional (BR) | `tv` | - |
| 1234 | `ch_507da6cb85` | TRT Haber | Variedades | Nacional (BR) | `tv` | - |
| 1235 | `ch_e05e431106` | TRT Müzik | Variedades | Nacional (BR) | `tv` | - |
| 1236 | `ch_f9771e1046` | TSN Livigno | Variedades | Nacional (BR) | `tv` | - |
| 1237 | `ch_6e32dfff34` | TV7 Benevento | Variedades | Nacional (BR) | `tv` | - |
| 1238 | `ch_85d92bdc00` | TVA | Variedades | Nacional (BR) | `tv` | Sim |
| 1239 | `ch_6ac2ccda31` | TVM | Variedades | Nacional (BR) | `tv` | - |
| 1240 | `ch_cc2165da5f` | TVMás | Variedades | Nacional (BR) | `tv` | - |
| 1241 | `ch_859b731332` | TVP Mazatlan - MX | Variedades | Nacional (BR) | `tv` | - |
| 1242 | `ch_864c7ce9e1` | Teen Mom – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1243 | `ch_0218116e27` | Teenage Mutant Ninja Turtles – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1244 | `ch_4eb6c77fa4` | Tele Club Italia | Variedades | Nacional (BR) | `tv` | - |
| 1245 | `ch_156da80a80` | Tele Ischia | Variedades | Nacional (BR) | `tv` | - |
| 1246 | `ch_2511d21f17` | Tele Liguria Sud | Variedades | Nacional (BR) | `tv` | - |
| 1247 | `ch_0db8c55c89` | Tele One | Variedades | Nacional (BR) | `tv` | - |
| 1248 | `ch_f3483bc2c9` | Tele Tricolore | Variedades | Nacional (BR) | `tv` | - |
| 1249 | `ch_c0440ba8ef` | Tele Tutto 24 | Variedades | Nacional (BR) | `tv` | - |
| 1250 | `ch_f3e8773ca0` | TeleBielingue | Variedades | Nacional (BR) | `tv` | - |
| 1251 | `ch_f1d6985208` | TeleMilano | Variedades | Nacional (BR) | `tv` | - |
| 1252 | `ch_51110d9782` | TeleRama Lecce | Variedades | Nacional (BR) | `tv` | - |
| 1253 | `ch_3a04417d1e` | Telearte Tv | Variedades | Nacional (BR) | `tv` | - |
| 1254 | `ch_d483199fcb` | Telejato | Variedades | Nacional (BR) | `tv` | - |
| 1255 | `ch_33efb9d450` | Teleticino | Variedades | Nacional (BR) | `tv` | - |
| 1256 | `ch_d38b3ae3a2` | Teleuniverso | Variedades | Nacional (BR) | `tv` | - |
| 1257 | `ch_022397a23b` | The Asylum – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1258 | `ch_1b62ac52d3` | The Beach Show | Variedades | Nacional (BR) | `tv` | Sim |
| 1259 | `ch_4ce627b159` | The Boat Show – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1260 | `ch_f68fbc3b50` | The Hills – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1261 | `ch_092ea82541` | The pet collective – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1262 | `ch_5a128d6276` | Top Gear – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1263 | `ch_3f9531bccf` | Totò – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1264 | `ch_44ec4b1de8` | Travelxp | Variedades | Nacional (BR) | `tv` | - |
| 1265 | `ch_c49a0e1cda` | Tuscia Sabina 2000 | Variedades | Nacional (BR) | `tv` | - |
| 1266 | `ch_b7597e7d56` | Tvrs Tv | Variedades | Nacional (BR) | `tv` | - |
| 1267 | `ch_bc65e82360` | Ultimate Classic Wrestling – Pluto TV - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1268 | `ch_2eff6726f4` | Umbria Tv | Variedades | Nacional (BR) | `tv` | - |
| 1269 | `ch_6024672769` | Uniteve | Variedades | Nacional (BR) | `tv` | - |
| 1270 | `ch_b69d90f0dd` | Urban Mix | Variedades | Nacional (BR) | `tv` | - |
| 1271 | `ch_917bef06b5` | Vera TV | Variedades | Nacional (BR) | `tv` | - |
| 1272 | `ch_a59728efc5` | Very Local | Variedades | Internacional | `tv` | - |
| 1273 | `ch_d7f4cf9d6c` | Very Local Baltimore - WBAL | Variedades | Nacional (BR) | `tv` | - |
| 1274 | `ch_63653314e8` | Very Local Birmingham - WVTM | Variedades | Nacional (BR) | `tv` | - |
| 1275 | `ch_c4a14b41b0` | Very Local Greenville - WYFF | Variedades | Nacional (BR) | `tv` | - |
| 1276 | `ch_e6b7c69d93` | Very Local Lancaster - WGAL | Variedades | Nacional (BR) | `tv` | - |
| 1277 | `ch_80068e8607` | Very Local Maine - WMTW | Variedades | Nacional (BR) | `tv` | - |
| 1278 | `ch_636af18412` | Very Local Manchester - WMUR | Variedades | Nacional (BR) | `tv` | - |
| 1279 | `ch_66c0de79ee` | Very Local Milwaukee - WISN | Variedades | Nacional (BR) | `tv` | - |
| 1280 | `ch_dd90931d81` | Very Local Monterey - KSBW | Variedades | Nacional (BR) | `tv` | - |
| 1281 | `ch_7f7590c70b` | Very Local New Orleans - WDSU | Variedades | Nacional (BR) | `tv` | - |
| 1282 | `ch_25d44edc63` | Very Local Oklahoma - Koco | Variedades | Nacional (BR) | `tv` | - |
| 1283 | `ch_924271a82d` | Very Local Omaha - KETV | Variedades | Nacional (BR) | `tv` | - |
| 1284 | `ch_b98fdcefd9` | Very Local Orlando - Wesh | Variedades | Nacional (BR) | `tv` | - |
| 1285 | `ch_1fd3b48381` | Very Local Savannah - WJCL | Variedades | Nacional (BR) | `tv` | - |
| 1286 | `ch_45986636e5` | Viaggi – Pluto TV | Variedades | Nacional (BR) | `tv` | - |
| 1287 | `ch_df8dfc4e3d` | Vida Nueva Centro Evangélico | Variedades | Nacional (BR) | `tv` | - |
| 1288 | `ch_7f72ac3394` | Videogame 1035 | Variedades | Nacional (BR) | `tv` | - |
| 1289 | `ch_b0d0fbc213` | Videogame 160 | Variedades | Nacional (BR) | `tv` | - |
| 1290 | `ch_17586ee5c9` | Videogame 217 | Variedades | Nacional (BR) | `tv` | - |
| 1291 | `ch_d26de16a33` | VoxAfrica - francês e inglês | Variedades | Nacional (BR) | `tv` | - |
| 1292 | `ch_17b32b849a` | VoxAfrica em inglês | Variedades | Nacional (BR) | `tv` | - |
| 1293 | `ch_64f8a2daa4` | Watch It Kid! - Galxy TV | Variedades | Nacional (BR) | `tv` | - |
| 1294 | `ch_5d8931b9ef` | Watch It Kid! / link 3 | Variedades | Nacional (BR) | `tv` | - |
| 1295 | `ch_4742d4749d` | Watch It Kid! / link 4 | Variedades | Nacional (BR) | `tv` | - |
| 1296 | `ch_4a65a874b5` | Welt der Wunder TV | Variedades | Nacional (BR) | `tv` | - |
| 1297 | `ch_1bdbba7f06` | ge Fast | Variedades | Nacional (BR) | `tv` | - |
| 1298 | `ch_62510d6d4b` | Вистел | Variedades | Nacional (BR) | `tv` | Sim |
| 1299 | `ch_109d249068` | 🇪🇬 EGITO | Variedades | Nacional (BR) | `tv` | - |
| 1300 | `ch_9df18e7524` | 🇰🇷 COREIA DO SUL | Variedades | Nacional (BR) | `tv` | - |
| 1301 | `ch_3439a0d6f1` | 🇸🇦 ARÁBIA SAUDITA | Variedades | Nacional (BR) | `tv` | - |
| 1302 | `ch_9b98d47667` | 🇹🇳 TUNÍSIA | Variedades | Nacional (BR) | `tv` | - |
| 1303 | `ch_383e115b1c` | Animal Planet (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1304 | `ch_5c9eff6f31` | Arte 1 | Variedades | Nacional (BR) | `tv` | - |
| 1305 | `ch_7c7630ddab` | Discovery Channel (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1306 | `ch_7f7a3ea4ee` | Discovery Home & Health | Variedades | Nacional (BR) | `tv` | - |
| 1307 | `ch_82a32ae021` | Discovery Home & Health (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1308 | `ch_29f95051ac` | Discovery Science | Variedades | Nacional (BR) | `tv` | - |
| 1309 | `ch_cdd6fdc356` | Discovery Science (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1310 | `ch_ac0638a2fe` | Discovery Theater | Variedades | Nacional (BR) | `tv` | - |
| 1311 | `ch_4dd5d229f3` | Discovery Theater (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1312 | `ch_bdf333b1b6` | Discovery Turbo (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1313 | `ch_3bac337db7` | Discovery World (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1314 | `ch_83bd890435` | Fish TV | Variedades | Nacional (BR) | `tv` | - |
| 1315 | `ch_5fd26e5230` | History Channel (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1316 | `ch_1ed5f713d3` | Investigation Discovery (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1317 | `ch_ec90712304` | Investigation Discovery ID | Variedades | Nacional (BR) | `tv` | - |
| 1318 | `ch_57874d05f3` | Radiocanal San Francisco | Variedades | Nacional (BR) | `tv` | - |
| 1319 | `ch_afcfbacb8f` | TLC (Digital Leve) | Variedades | Nacional (BR) | `tv` | - |
| 1320 | `ch_a0baf66a3b` | WooHoo | Variedades | Nacional (BR) | `tv` | - |
| 1321 | `ch_3b8e5b7bb4` | like Gecko) Chrome/152.0.0.0 Safari/537.36 | Variedades | Nacional (BR) | `tv` | - |
| 1322 | `ch_40a5cc925b` | 24 Kanal | Variedades | Nacional (BR) | `tv` | - |
| 1323 | `ch_09691f99b5` | 5aab TV | Variedades | Nacional (BR) | `tv` | - |
| 1324 | `ch_4d685ad215` | A&E Latin America Brazil | Variedades | Nacional (BR) | `tv` | - |
| 1325 | `ch_9006988fb0` | ALB UK TV | Variedades | Nacional (BR) | `tv` | - |
| 1326 | `ch_095b9626df` | AVI Rewind | Variedades | Nacional (BR) | `tv` | - |
| 1327 | `ch_093e651f54` | Ajyal TV | Variedades | Nacional (BR) | `tv` | - |
| 1328 | `ch_54882912c7` | Al Horreya TV | Variedades | Nacional (BR) | `tv` | - |
| 1329 | `ch_6a11a9e02e` | Al Sharqiya | Variedades | Nacional (BR) | `tv` | - |
| 1330 | `ch_1f22f28ddf` | Arirang | Variedades | Nacional (BR) | `tv` | - |
| 1331 | `ch_1c079b0079` | Arirang World | Variedades | Nacional (BR) | `tv` | - |
| 1332 | `ch_ade7be2918` | Atlanta Channel | Variedades | Nacional (BR) | `tv` | - |
| 1333 | `ch_4bf553f3d3` | BRAVO WALT | Variedades | Nacional (BR) | `tv` | - |
| 1334 | `ch_92082c425c` | CCTV-6 | Variedades | Nacional (BR) | `tv` | - |
| 1335 | `ch_451ed8ae5a` | CCTV-Storm Theater | Variedades | Nacional (BR) | `tv` | - |
| 1336 | `ch_b81e692dca` | Canada One (CA) | Variedades | Nacional (BR) | `tv` | - |
| 1337 | `ch_b63e7f65a9` | Canal 13 La Rioja | Variedades | Nacional (BR) | `tv` | - |
| 1338 | `ch_28d95445d9` | Canal 3 Pinamar | Variedades | Nacional (BR) | `tv` | - |
| 1339 | `ch_fcf1827713` | Canal 3 Tacural | Variedades | Nacional (BR) | `tv` | - |
| 1340 | `ch_4428e05238` | Canal 8 Italia | Variedades | Nacional (BR) | `tv` | - |
| 1341 | `ch_28330d2a76` | Canal 9 Resistencia | Variedades | Nacional (BR) | `tv` | - |
| 1342 | `ch_ce7e363dc2` | Canal Alpha Jura | Variedades | Nacional (BR) | `tv` | - |
| 1343 | `ch_76c058b64b` | Canal Sete | Variedades | Nacional (BR) | `tv` | - |
| 1344 | `ch_f3ca511f5b` | Canale 7 | Variedades | Nacional (BR) | `tv` | - |
| 1345 | `ch_57c978092b` | Canale 7 Puglia | Variedades | Nacional (BR) | `tv` | - |
| 1346 | `ch_0639adaf6e` | Creta | Variedades | Nacional (BR) | `tv` | - |
| 1347 | `ch_d24dea7d34` | Darcizzle Offshore | Variedades | Nacional (BR) | `tv` | - |
| 1348 | `ch_8eb5c3f42f` | De Pelicula Latin America | Variedades | Nacional (BR) | `tv` | - |
| 1349 | `ch_0baff2c0c7` | De Pelicula Plus | Variedades | Nacional (BR) | `tv` | - |
| 1350 | `ch_3016511fe3` | Digital Tv7 Benevento | Variedades | Nacional (BR) | `tv` | - |
| 1351 | `ch_764c2069b4` | Disney Channel Latin America Center | Variedades | Nacional (BR) | `tv` | - |
| 1352 | `ch_ad2cd28a41` | Disney Channel Latin America Mexico | Variedades | Nacional (BR) | `tv` | - |
| 1353 | `ch_db178cf86d` | Esperia TV | Variedades | Nacional (BR) | `tv` | - |
| 1354 | `ch_f0acfc81b3` | Folk Club TV | Variedades | Nacional (BR) | `tv` | - |
| 1355 | `ch_96eecadad0` | Forensic Files - Portugal (PT) | Variedades | Portugal (PT) | `tv` | - |
| 1356 | `ch_7792471b7f` | Hallmark Mystery | Variedades | Nacional (BR) | `tv` | - |
| 1357 | `ch_de1320d2ff` | Himlen TV7 | Variedades | Nacional (BR) | `tv` | - |
| 1358 | `ch_049addbc87` | Holvoet | Variedades | Nacional (BR) | `tv` | - |
| 1359 | `ch_e7b0eb1076` | Holvoet Copiapo | Variedades | Nacional (BR) | `tv` | - |
| 1360 | `ch_8410f67e2e` | IFC | Variedades | Nacional (BR) | `tv` | - |
| 1361 | `ch_dca2136438` | INTV | Variedades | Nacional (BR) | `tv` | - |
| 1362 | `ch_2bfa904073` | Investment Pitch | Variedades | Nacional (BR) | `tv` | - |
| 1363 | `ch_a4be0c0de7` | Ionian Channel | Variedades | Nacional (BR) | `tv` | - |
| 1364 | `ch_7d5fa2f585` | Italia 2 TV | Variedades | Nacional (BR) | `tv` | - |
| 1365 | `ch_93ee3ecf5a` | KTK Channel | Variedades | Nacional (BR) | `tv` | - |
| 1366 | `ch_b354ac4525` | Key TV | Variedades | Nacional (BR) | `tv` | - |
| 1367 | `ch_e26a656b38` | KulturMD | Variedades | Nacional (BR) | `tv` | - |
| 1368 | `ch_189d3280c9` | Light Channel | Variedades | Nacional (BR) | `tv` | - |
| 1369 | `ch_fc7ff25a79` | MASTER TV | Variedades | Nacional (BR) | `tv` | - |
| 1370 | `ch_7c0e988ceb` | MDF.1 | Variedades | Nacional (BR) | `tv` | - |
| 1371 | `ch_50be23f6f6` | MEXICO:Multimedios | Variedades | Nacional (BR) | `tv` | - |
| 1372 | `ch_db7d87ad11` | MEXICO:Multimedios Monterrey | Variedades | Nacional (BR) | `tv` | - |
| 1373 | `ch_caa70f757f` | MILENIO | Variedades | Nacional (BR) | `tv` | - |
| 1374 | `ch_b20e8cfb31` | MULTIMEDIOS | Variedades | Nacional (BR) | `tv` | - |
| 1375 | `ch_322f1cf0a9` | MUNDO_SALVAJE | Variedades | Nacional (BR) | `tv` | - |
| 1376 | `ch_57ebc3b152` | Mir 24 | Variedades | Nacional (BR) | `tv` | - |
| 1377 | `ch_15c970379d` | Multimedios Monterrey | Variedades | Nacional (BR) | `tv` | Sim |
| 1378 | `ch_9f95eaa7e8` | Multimedios Torreon | Variedades | Nacional (BR) | `tv` | - |
| 1379 | `ch_513a1706bb` | N24 Doku | Variedades | Nacional (BR) | `tv` | - |
| 1380 | `ch_a00cabdf07` | NG Federal | Variedades | Nacional (BR) | `tv` | - |
| 1381 | `ch_35568a969b` | NRBTV | Variedades | Nacional (BR) | `tv` | - |
| 1382 | `ch_7309ce1abf` | NTK TV | Variedades | Nacional (BR) | `tv` | - |
| 1383 | `ch_c4d0b4287f` | Noa 4 Hamburg | Variedades | Nacional (BR) | `tv` | - |
| 1384 | `ch_620351ec16` | Noa 4 Norderstedt | Variedades | Nacional (BR) | `tv` | - |
| 1385 | `ch_58dd8cdbba` | Nothing Scripted | Variedades | Nacional (BR) | `tv` | - |
| 1386 | `ch_e6dd0e3ea2` | Nova Era TV | Variedades | Nacional (BR) | `tv` | - |
| 1387 | `ch_447ec85735` | Novoe TV | Variedades | Nacional (BR) | `tv` | - |
| 1388 | `ch_8b55848459` | OK Dessau | Variedades | Nacional (BR) | `tv` | - |
| 1389 | `ch_7fd6e6c899` | OK Magdeburg | Variedades | Nacional (BR) | `tv` | - |
| 1390 | `ch_1b0e4bf43d` | OK Merseburg-Querfurt | Variedades | Nacional (BR) | `tv` | - |
| 1391 | `ch_1619053ddb` | OK Salzwedel | Variedades | Nacional (BR) | `tv` | - |
| 1392 | `ch_c9dabeff8c` | OK Stendal | Variedades | Nacional (BR) | `tv` | - |
| 1393 | `ch_85da9a6ac9` | OK Wernigerode | Variedades | Nacional (BR) | `tv` | - |
| 1394 | `ch_54269b5fbb` | ONT | Variedades | Nacional (BR) | `tv` | - |
| 1395 | `ch_7cdc2d3c64` | Omroep Zeeland | Variedades | Nacional (BR) | `tv` | - |
| 1396 | `ch_81b93630f0` | Onda Algeciras TV | Variedades | Nacional (BR) | `tv` | - |
| 1397 | `ch_27d9c111a6` | PUNKTum Fernsehen | Variedades | Nacional (BR) | `tv` | - |
| 1398 | `ch_acd18cef86` | Panamericana TV | Variedades | Nacional (BR) | `tv` | - |
| 1399 | `ch_1e27dc67d4` | Plim Plim | Variedades | Nacional (BR) | `tv` | - |
| 1400 | `ch_73688ee524` | Primer TV | Variedades | Nacional (BR) | `tv` | - |
| 1401 | `ch_9c41303d0b` | RAN1 | Variedades | Nacional (BR) | `tv` | - |
| 1402 | `ch_ba92fd4ff1` | RBC | Variedades | Nacional (BR) | `tv` | Sim |
| 1403 | `ch_50be019a30` | RBW | Variedades | Nacional (BR) | `tv` | - |
| 1404 | `ch_e8d304f849` | RFH | Variedades | Nacional (BR) | `tv` | - |
| 1405 | `ch_8073268d6f` | RPP TV | Variedades | Nacional (BR) | `tv` | - |
| 1406 | `ch_17cbd16ebd` | RTN Neuquen | Variedades | Nacional (BR) | `tv` | - |
| 1407 | `ch_78b86e0b8b` | Red Advenir | Variedades | Nacional (BR) | `tv` | - |
| 1408 | `ch_8ec2fc5b0d` | Renome | Variedades | Nacional (BR) | `tv` | - |
| 1409 | `ch_d046f7b433` | Rik Sat | Variedades | Nacional (BR) | `tv` | - |
| 1410 | `ch_f11ab13142` | Rumbo Minero TV | Variedades | Nacional (BR) | `tv` | - |
| 1411 | `ch_9b059f262d` | SEÑAL COLOMBIA | Variedades | Nacional (BR) | `tv` | - |
| 1412 | `ch_b93e2f1fa2` | SYFY | Variedades | Nacional (BR) | `tv` | - |
| 1413 | `ch_d48f0ae150` | Saarland Fernsehen 1 | Variedades | Nacional (BR) | `tv` | - |
| 1414 | `ch_1aebeab422` | Saarland Fernsehen 2 | Variedades | Nacional (BR) | `tv` | - |
| 1415 | `ch_9b5e15f701` | Senzi | Variedades | Nacional (BR) | `tv` | - |
| 1416 | `ch_3eebd5331a` | Sharqiya Kalba TV | Variedades | Nacional (BR) | `tv` | - |
| 1417 | `ch_0480ac69e5` | Shop Channel | Variedades | Nacional (BR) | `tv` | - |
| 1418 | `ch_7fce60e831` | Sidewalks | Variedades | Nacional (BR) | `tv` | - |
| 1419 | `ch_fa5d0315f6` | Simon (New!) | Variedades | Nacional (BR) | `tv` | - |
| 1420 | `ch_5af8f32b0c` | Slavonska Televizija | Variedades | Nacional (BR) | `tv` | - |
| 1421 | `ch_d76d415ba8` | Sonnenklar TV | Variedades | Nacional (BR) | `tv` | - |
| 1422 | `ch_3850fd739c` | Star Channel (Chile) | Variedades | Nacional (BR) | `tv` | - |
| 1423 | `ch_8ef63a7b67` | Star Channel Latin America South | Variedades | Nacional (BR) | `tv` | - |
| 1424 | `ch_38c4ed9b4e` | TLC Latin America Brazil | Variedades | Nacional (BR) | `tv` | - |
| 1425 | `ch_2a39c38b35` | TRK 555 | Variedades | Nacional (BR) | `tv` | - |
| 1426 | `ch_88fdeb65f3` | TRK Krug Odessa | Variedades | Nacional (BR) | `tv` | - |
| 1427 | `ch_15555b40d8` | TRO Soyuz | Variedades | Nacional (BR) | `tv` | - |
| 1428 | `ch_06ba5f106c` | TV7 Colmar | Variedades | Nacional (BR) | `tv` | - |
| 1429 | `ch_490449b905` | TVA Vicenza | Variedades | Nacional (BR) | `tv` | - |
| 1430 | `ch_4b3e483c29` | TVN SERVICIOS 5 | Variedades | Nacional (BR) | `tv` | - |
| 1431 | `ch_4147769db3` | Tag TV | Variedades | Nacional (BR) | `tv` | - |
| 1432 | `ch_69594b520f` | Tele Abruzzo | Variedades | Nacional (BR) | `tv` | - |
| 1433 | `ch_025d621c97` | TeleChiara Vicenza | Variedades | Nacional (BR) | `tv` | - |
| 1434 | `ch_6e51f3389b` | TeleSafor | Variedades | Nacional (BR) | `tv` | Sim |
| 1435 | `ch_d7b2c2db29` | TeleTusciaSabina 2000 | Variedades | Nacional (BR) | `tv` | - |
| 1436 | `ch_6691ea933d` | Telefoggia | Variedades | Nacional (BR) | `tv` | - |
| 1437 | `ch_c1388f80cb` | Teleleonessa | Variedades | Nacional (BR) | `tv` | - |
| 1438 | `ch_2ca494d45c` | Telemax Hermosillo | Variedades | Nacional (BR) | `tv` | - |
| 1439 | `ch_f1c3c1569e` | Telemundo Internacional | Variedades | Nacional (BR) | `tv` | - |
| 1440 | `ch_666776fc7f` | Televizia OSEM | Variedades | Nacional (BR) | `tv` | - |
| 1441 | `ch_18045baca6` | Tooku | Variedades | Nacional (BR) | `tv` | - |
| 1442 | `ch_9f29faa5ff` | Trivu | Variedades | Nacional (BR) | `tv` | - |
| 1443 | `ch_4b34217353` | WOS TV | Variedades | Nacional (BR) | `tv` | - |
| 1444 | `ch_7b40431098` | Wairarapa TV | Variedades | Nacional (BR) | `tv` | - |
| 1445 | `ch_8eea50241b` | Watar TV | Variedades | Nacional (BR) | `tv` | - |
| 1446 | `ch_25623dc8cc` | WeatherNation | Variedades | Nacional (BR) | `tv` | - |
| 1447 | `ch_f0cd6b54d0` | Willax TV | Variedades | Nacional (BR) | `tv` | - |
| 1448 | `ch_1a8320737b` | Xplore Channel | Variedades | Nacional (BR) | `tv` | - |
| 1449 | `ch_b8b15658ba` | dlaCiebie TV | Variedades | Nacional (BR) | `tv` | - |
| 1450 | `ch_8cc282d895` | iptvtools_199 | Variedades | Nacional (BR) | `tv` | - |
| 1451 | `ch_363bb1ca18` | iptvtools_57 | Variedades | Nacional (BR) | `tv` | - |
| 1452 | `ch_6c8eb4a164` | Дніпро TV | Variedades | Nacional (BR) | `tv` | - |

---

## 3. Canais Corrigidos por Substituição de Link (55 Canais)

| Canal | Categoria | Falha do Link Antigo | Novo Link Funcional Ativado |
| :--- | :--- | :--- | :--- |
| TV Cultura - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`https://player-tvcultura.stream.uol.com.br/live/tvcultu...`) | `https://v-us-01.wisestream.io/memfs/e8740862-7a1f-45f3-acb2-4f357e1440` |
| Band - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`https://gerenciar.vivatele.com/live/viva_padrao/viva238...`) | `https://video09.logicahost.com.br/tvmodelo/tvmodelo/chunklist_w1468780` |
| TVE - Porto Alegre (RS) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`https://streaming.procergs.com.br:8443/tve/stve/playlis...`) | `http://streaming.procergs.com.br:1935/tve/stve/playlist.m3u8` |
| Rede SPTV Brasil - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`https://video01.logicahost.com.br/websptv/websptv/playl...`) | `https://video01.logicahost.com.br/websptv/websptv/chunklist.m3u8` |
| TV Difusão - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`https://tvdsoultv.acessaradios.com.br/tvdsoultv/tvdsoul...`) | `https://tvdsite.redesuatv.com.br/tvdsite/tvdsite.stream/playlist.m3u8` |
| AgroCanal - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) (`http://170.83.49.66:8083/AGROCANALHD/index.m3u8...`) | `http://186.219.52.187/agro_canal/index.m3u8` |
| Canal Rural - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) (`http://170.83.49.66:8083/CANALRURALHD/index.m3u8...`) | `http://186.219.52.187/canal_rural/index.m3u8` |
| SESC TV - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) (`http://170.83.49.66:8083/SESCTVHD/index.m3u8...`) | `http://186.219.52.187/sesc_tv/index.m3u8` |
| CNN Brasil | Noticiário | Timeout (servidor não respondeu em 5s) (`https://d25usgadhphvwi.cloudfront.net/hls/main.m3u8...`) | `https://amg01391-sbtinfast-amg01391c11-lg-br-9982.playouts.now.amagi.t` |
| Reuters | Noticiário | Sub-playlist HLS quebrada (HTTP 400) (`https://amg00453-reuters-amg00453c1-rakuten-uk-2110.pla...`) | `https://amg00453-reuters-amg00453c1-rakuten-uk-2110.playouts.now.amagi` |
| TV Pai Eterno - Trindade (GO) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) (`https://video09.logicahost.com.br/paieterno/paieterno/p...`) | `http://186.219.52.187/pai_eterno/index.m3u8` |
| Yu-Gi-Oh | Infantil | Timeout (servidor não respondeu em 5s) (`https://ipv4.pluto.tv/api/tn/video/playout/v2/stitch/hl...`) | `https://amg01796-amg01796c19-rakuten-gb-7486.playouts.now.amagi.tv/pla` |
| Baby Shark TV | Infantil | Timeout (servidor não respondeu em 5s) (`https://ipv4.pluto.tv/api/tn/video/playout/v2/stitch/hl...`) | `https://c0c65b821b3542c3a4dca92702f59944.mediatailor.us-east-1.amazona` |
| Bloomberg TV | Noticiário | Timeout (servidor não respondeu em 5s) (`https://liveproduseast.global.ssl.fastly.net/us/Channel...`) | `https://bloomberg.com/media-manifest/streams/eu.m3u8` |
| CBS News | Noticiário | HTTP 400 (`https://cbsnews.akamaized.net/hls/live/2020607/cbsnline...`) | `https://dai.google.com/linear/hls/event/Sid4xiTQTkCT1SLu6rjUSQ/master.` |
| Red Bull TV | Esporte | Timeout/erro ao abrir sub-playlist HLS (stream parado) (`https://d03ae6b5c6724c24867e97a3dc04934a.mediatailor.us...`) | `https://dms.redbull.tv/v3/linear-borb/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpX` |
| 70s Cinema | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5f4d878d3d19b30007d2e782.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5f4d878d3` |
| 80s Rewind | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5ca525b650be2571e3943c63.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5ca525b65` |
| 90s Throwback | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5f4d86f51` |
| Adrenalina Pura TV | Filmes | Timeout (servidor não respondeu em 5s) (`https://ipv4.pluto.tv/api/tn/video/playout/v2/stitch/hl...`) | `https://amg00740-sofa-amg00740c7-lg-br-7305.playouts.now.amagi.tv/1080` |
| Filmelier TV | Filmes | Timeout (servidor não respondeu em 5s) (`https://ipv4.pluto.tv/api/tn/video/playout/v2/stitch/hl...`) | `https://amg00740-sofa-amg00740c8-tcl-us-7180.playouts.now.amagi.tv/108` |
| BBC Drama | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-62e7fa5ab5062e0007dcf97d.m3u8...`) | `https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/pla` |
| Flicks of Fury | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-58e55b14ad8e9c364d55f717.m3u8...`) | `https://stitcher.pluto.tv/stitch/hls/channel/58e55b14ad8e9c364d55f717/` |
| Goldmines | Filmes | Timeout (servidor não respondeu em 5s) (`https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8...`) | `https://streams.tangotv.in/GOLDMINES/ORIGIN/index.m3u8` |
| MBC Drama | Filmes | Sub-playlist HLS quebrada (HTTP 404) (`https://mbc1-enc.edgenextcdn.net/out/v1/b0b3a0e6750d440...`) | `https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-plus-drama/e372` |
| Paramount Movie Channel | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5cb0cae7a461406ffe3f5213.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5cb0cae7a` |
| Cine Estrella | Filmes | HTTP 404 (`https://aegis-cloudfront-1.tubi.video/e1921b21-6cd6-4b2...`) | `https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg00567-estrellamedia-cinee` |
| Pluto TV Crime Movies | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5f4d8594eb979c0007706de7.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5f4d8594e` |
| Pluto TV Drama | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5b4e92e4694c027be6ecece1.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5b4e92e46` |
| Pluto TV Romance | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5a66795ef91fef2c7031c599.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5a66795ef` |
| Pluto TV Spotlight | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5ba3fb9c4b078e0f37ad34e8.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5ba3fb9c4` |
| Pluto TV Staff Picks | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5f4d863b98b41000076cd061.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5f4d863b9` |
| Pluto TV Terror | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5c6dc88fcd232425a6e0f06e.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5c6dc88fc` |
| Pluto TV Thrillers | Filmes | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5b4e69e08291147bd04a9fd7.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5b4e69e08` |
| The Asylum | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) (`https://d1i3g4v4xlfhad.cloudfront.net/The_Asylum.m3u8...`) | `http://service-stitcher.clusters.pluto.tv/stitch/hls/channel/591105034` |
| Retro TV | Música | Timeout de leitura do stream (`https://stream.enlineatv.net/hls/retrotv/1_2/index.m3u8...`) | `http://stream.mediawork.cz/retrotv//retrotvHQ1/chunklist_w119998573.m3` |
| Discovery Channel | Variedades | Manifesto M3U8 vazio (sem segmentos nem variantes) (`http://hls1.sua.tv:80/live/discoverychannelfhd/s.m3u8...`) | `https://streaming.aurora.enhanced.live/live/mpc/enl0eG1mLmVncmVzcy5mZD` |
| The Pet Collective | Variedades | Timeout (servidor não respondeu em 5s) (`https://ipv4.pluto.tv/api/tn/video/playout/v2/stitch/hl...`) | `https://the-pet-collective-international-es.samsung.wurl.tv/playlist.m` |
| Pluto TV Misterios | Variedades | Timeout (servidor não respondeu em 5s) (`https://jmp2.uk/plu-5fac52f142044f00078e2a51.m3u8...`) | `https://service-stitcher.clusters.pluto.tv/stitch/hls/channel/5dcde2f5` |
| MasterChef | Variedades | Timeout de leitura do stream (`https://jmp2.uk/plu-6077045b6031bd00078de127.m3u8...`) | `https://dfr80qz435crc.cloudfront.net/ABCD/Amagi/Banijay_Rights/Masterc` |
| RECORD - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`http://tvvitoria2.viacast.tv/livepl/tvvitoria_2_origina...`) | `https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/chunklist.m3` |
| REDE FAMILIA - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) (`http://srv9.zoeweb.tv:1935/zw901/smil:zw901.smil/playli...`) | `http://186.219.52.187/rede_familia/index.m3u8` |
| REDE SECULO 21 - Nacional (BR) | Canal Aberto | HTTP 400 (`http://tvseculo21-lh.akamaihd.net/i/tvseculo_1@16110/ma...`) | `https://cdn.live.br1.jmvstream.com/w/LVW-19954/LVW19954_V2nXt9iI2m/chu` |
| 3 ABN KIDS | Infantil | HTTP 404 (`http://moiptvus-lh.akamaihd.net:80/i/kidslive_1@328343/...`) | `https://3abn.bozztv.com/3abn2/Kids_live/smil:Kids_live.smil/playlist.m` |
| GLOBO NEWS | Noticiário | Timeout (servidor não respondeu em 5s) (`http://5.79.68.138:8081/look/globonews/playlist.m3u8...`) | `http://79.127.238.228:14093` |
| TELECINE ACTION | Filmes | Timeout (servidor não respondeu em 5s) (`http://live-s101.abweb.com/liveabs101/ngrp:action.strea...`) | `http://46.151.196.223:14326` |
| :24 | Variedades | Resposta vazia (0 bytes) (`https://sktv.plainrock127.xyz/get.php?x=STV24...`) | `https://streaming.astrakhan.ru/astrakhan24/playlist.m3u8` |
| CANAL ONCE | Variedades | Manifesto M3U8 vazio (sem segmentos nem variantes) (`https://vivo.canaloncelive.tv/alivepkgr3/ngrp:cepro_all...`) | `https://d24sa4vr9gvjv.cloudfront.net/index_720.m3u8` |
| MASTER TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) (`http://wowza.catve.com.br:1935/live2/livestream/playlis...`) | `http://wowza4.catve.com.br:1935/mastertv/livestream/live.m3u8` |
| PORTO CANAL | Variedades | Timeout (servidor não respondeu em 5s) (`http://213.13.26.11:1935/live/portocanal/KodiPortugal.p...`) | `https://pull-live-156-1.global.ssl.fastly.net/pc5865dc25400thmb-ea6bf0` |
| India Today | Variedades | Timeout (servidor não respondeu em 5s) (`https://feeds.intoday.in/aajtak/api/master.m3u8...`) | `https://indiatodaylive.akamaized.net/hls/live/2014320/indiatoday/india` |
| Saarland Fernsehen 1 | Variedades | Timeout (servidor não respondeu em 5s) (`https://saarland1.iptv-playoutcenter.de/saarland1/saarl...`) | `http://saarland1.iptv-playoutcenter.de/saarland1/saarland1.stream_1/pl` |
| Saarland Fernsehen 2 | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) (`https://saarland2.iptv-playoutcenter.de/saarland2/saarl...`) | `http://saarland2.iptv-playoutcenter.de/saarland2/saarland2.stream_2/pl` |
| Вистел | Variedades | Timeout (servidor não respondeu em 5s) (`https://live.vtv.mk/live/vtv/chunks.m3u8...`) | `https://tvchannelstream1.tvzvezda.ru/cdn/tvzvezda/playlist.m3u8` |
| CGTN | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) (`http://news.cgtn.com/resource/live/english/cgtn-news.m3...`) | `https://amg00405-rakutentv-cgtn-rakuten-i9tar.amagi.tv/master.m3u8?ads` |

---

## 4. Canais e Entradas Removidos / Desativados (6913 Registros)

| Nome Identificado | Categoria Estimada | Motivo Exato da Remoção / Falha |
| :--- | :--- | :--- |
| Persiana Comedy | Variedades | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Junior | Infantil | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Rap - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Turkiye - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (persian) |
| Thai PBS - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (thai) |
| Persiana Plus | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| A Arte das Oito Armas | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Beira do Machado | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Cura | Filmes | Host local/morto bloqueado na triagem |
| A Cura Pela Graca | Filmes | Host local/morto bloqueado na triagem |
| A Determinação Para Começar Algo | Filmes | Host local/morto bloqueado na triagem |
| A Guerra dos Mundos – O Ataque 2023 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A HISTÓRIA DE JUDAS E JESUS | Filmes | Host local/morto bloqueado na triagem |
| A Influencer | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Jornada Uma Viagem pelo Tempo | Filmes | Host local/morto bloqueado na triagem |
| A Maldição do Casamento | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Meia-irmã Feia | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Nova Geração da Máfia | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Paris Errada | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A RESTAURAÇÃO DA IGREJA E DOS SEUS LÍDERES | Filmes | Host local/morto bloqueado na triagem |
| A Semente do Mal | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Substância | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Vespa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| ALIANÇAS DE SUSTENTAÇÃO | Filmes | Host local/morto bloqueado na triagem |
| AXN Asia Indonesia | Filmes | Canal estrangeiro fora da grade PT-BR (indonesia) |
| AXN Black Hungary | Filmes | Canal estrangeiro fora da grade PT-BR (hungary) |
| AXN Black Poland | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| AXN White (Poland) | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| Acordo com o Diabo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ad Vitam | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Agente Oculto | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Agente Zero | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Alice in Borderland - Alice in Borderland (Dublado PT-BR) T3E8 (T3E8) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Alienígena | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie 3 - O Casamento | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie 5 – O Último Stifler Virgem | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie 6 – Caindo em Tentação | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie 7- O Livro do Amor | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie 8– O Reencontro | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| American Pie- A Primeira Vez é Inesquecível | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amigos Sem Compromisso | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amityville 2 – A Possessão | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amityville 3: O Demônio | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amor Bandido | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amor na Medida Certa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| As Apimentadas: Tudo ou Nada | Filmes | Link Google Drive / chave API exposta bloqueada |
| As Aventuras Sexuais de um Casal em Crise | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| As Aventuras de Max Keeble | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| As Vantagens de Ser Invisível | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Asianet Movies (396p) | Filmes | Canal estrangeiro fora da grade PT-BR (asianet) |
| Até a Morte: Sobreviver é a Melhor Vingança | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Auction Hunters (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Auction Hunters (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Avatar (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Avatar Aang: The Last Airbender (Legendado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Avatar: Fire and Ash (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| B4U Kadak | Filmes | Canal estrangeiro fora da grade PT-BR (b4u) |
| B4U Movies | Filmes | Canal estrangeiro fora da grade PT-BR (b4u) |
| Baby Blue – Assassino em Série | Infantil | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bad Boys: Até o Fim | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bailarina – Do Universo de John Wick | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bater ou Correr | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bater ou Correr em Londres | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bogotá: A Cidade dos Sonhos Perdidos | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bollywood Russia | Filmes | Canal estrangeiro fora da grade PT-BR (russia) |
| Branca de Neve | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| CSI (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Canal+ Action Europe Magyar | Filmes | Canal estrangeiro fora da grade PT-BR (magyar) |
| Caos e Destruição | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Capitão América: Admirável Mundo Novo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Casamento Sangrento: A Viúva | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Caçada Final | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Celebração Macabra | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Cerco ao Terror: Ataque ao Templo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Chainsaw Man – O Filme: Arco da Reze | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| CineWow | Filmes | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| Cinemax (Czech Republic) | Filmes | Canal estrangeiro fora da grade PT-BR (czech) |
| Como Treinar o Seu Dragão | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Coração de campeão | Filmes | Host local/morto bloqueado na triagem |
| Davi e Golias | Filmes | Host local/morto bloqueado na triagem |
| De Volta à Ação | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Demon City | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Deu a Louca em Hollywood | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Dhurandhar: A Vingança | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Doc Martin (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Dupla Perigosa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| EXTRAORDINÁRIO | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ele é Um Gato! | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Enola Holmes 3 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Epic Bhojpuri | Filmes | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| Escapando do Inferno | Filmes | Host local/morto bloqueado na triagem |
| Escola da Máfia | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Estrada Para Redenção | Filmes | Host local/morto bloqueado na triagem |
| Eu sou Frankelda | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Evangelho é poder de Deus para salvação | Filmes | Host local/morto bloqueado na triagem |
| Expiação Limitada - Pr Hernane Santos | Filmes | Host local/morto bloqueado na triagem |
| FILMBOX+ Comedy Romania | Filmes | Canal estrangeiro fora da grade PT-BR (romania) |
| FILMBOX+ Festival Poland | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| FILMBOX+ Love & Crime Romania | Filmes | Canal estrangeiro fora da grade PT-BR (romania) |
| FILMBOX+ One Magyar | Filmes | Canal estrangeiro fora da grade PT-BR (magyar) |
| FIRMADOS NA VOCAÇÃO E NA ELEIÇÃO | Filmes | Host local/morto bloqueado na triagem |
| Feliz Aniversário Para Mim | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Free Guy: Assumindo o Controle | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| GERANDO UM PROPÓSITO EM ORAÇÃO | Filmes | Host local/morto bloqueado na triagem |
| GUERRA INTERIOR | Filmes | Host local/morto bloqueado na triagem |
| Garfield Fora d Casa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Gatos, Fios Dentais e Amassos | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Graça e Salvação | Filmes | Host local/morto bloqueado na triagem |
| Green Lantern (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Guerra Contra o Terror | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| HBO (Czech Republic) | Filmes | Canal estrangeiro fora da grade PT-BR (czech) |
| HBO 2 (Czech Republic) | Filmes | Canal estrangeiro fora da grade PT-BR (czech) |
| HBO 3 (Czech Republic) | Filmes | Canal estrangeiro fora da grade PT-BR (czech) |
| Hacker – Privacidade Violada | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Happy Days (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Happy Days (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Homem Aranha: Longe De Casa Db | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Homem com H | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Humane: Até Onde O Ser Humano Pode Chegar | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| IMPARTINDO O CORAÇÃO | Filmes | Host local/morto bloqueado na triagem |
| Inatividade Paranormal | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ip Man Kung Fu Master | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Iron Maiden: Burning Ambition | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| It – A Coisa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| JAG (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Jack Ryan de Tom Clancy: Guerra Fantasma | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Jacó O Homem que Lutou com Deus | Filmes | Host local/morto bloqueado na triagem |
| Kaiju No. 8: Missão de Reconhecimento | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Karatê Kid: Lendas | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Kino 1 (Russia) | Filmes | Canal estrangeiro fora da grade PT-BR (russia) |
| La7 Cinema | Filmes | Manifesto MPEG-DASH (.mpd) incompatível com TVs ES5 HLS |
| Little Brother | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Luz de Fogo | Filmes | Host local/morto bloqueado na triagem |
| MacGyver (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| MacGyver (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| MacGyver (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Matlock (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Medidas Extremas | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Medium (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Medium (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Meu Namorado é um Zumbi | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Michael | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ministração Juliano Son | Filmes | Host local/morto bloqueado na triagem |
| Missão Porto Seguro | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Missão Resgate: Vingança | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Mistério no Ártico | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Moana 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Morando com o Crush | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Movie Bangla | Filmes | Canal estrangeiro fora da grade PT-BR (bangla) |
| Mufasa: O Rei Leão | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Mulher nota 1000 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Máquina de Guerra | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| NCIS (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| NO CORAÇÃO DA ESCURIDÃO | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Na Trilha do Perigo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Na Zona Cinzenta | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Novocaine: À Prova de Dor | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Apocalipse de João | Filmes | Host local/morto bloqueado na triagem |
| O Ataque dos Tubarões | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Auto da Compadecida 2 | Esporte | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Brutalista | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O CHAMADO DE DEUS | Filmes | Host local/morto bloqueado na triagem |
| O Caminho para a Eternidade | Filmes | Host local/morto bloqueado na triagem |
| O Dono da Festa | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Dono da Festa 3 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Evangelho Segundo João!!! | Filmes | Host local/morto bloqueado na triagem |
| O Evangelho de Mateus | Filmes | Host local/morto bloqueado na triagem |
| O Exorcismo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Grande Mestre | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Grande Mestre 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Grande Mestre 3 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Homem nas Trevas | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Homem nas Trevas 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Livro De Daniel | Filmes | Host local/morto bloqueado na triagem |
| O Livro de Oséias | Filmes | Host local/morto bloqueado na triagem |
| O Livro de Rute Uma Jornada de Amor | Filmes | Host local/morto bloqueado na triagem |
| O Macaco | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Mago do Kremlin | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Mal Mora Aqui | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Melhor Fim de Semana de Todos | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Palhaço no Milharal | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Peregrino uma Jornada para o Céu | Filmes | Host local/morto bloqueado na triagem |
| O Poder do Perdão | Filmes | Host local/morto bloqueado na triagem |
| O Profeta Jeremias | Filmes | Host local/morto bloqueado na triagem |
| O Tatuador | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Troll da Montanha 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Urso do Pó Branco | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Velho Testamento | Filmes | Host local/morto bloqueado na triagem |
| O Veterano | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O poder da ação: Fazer o que é necessário ser feito | Filmes | Host local/morto bloqueado na triagem |
| O que a masturbação faz com ser Humano | Filmes | Host local/morto bloqueado na triagem |
| Oblivion 2013 Dub/ | Filmes | Link Google Drive / chave API exposta bloqueada |
| Obsessão | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Os Altos e Baixos do Amor | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Os Apóstolos de Jesus Cristo | Filmes | Host local/morto bloqueado na triagem |
| Os Bad Boas | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Os Dez mandamentos | Filmes | Host local/morto bloqueado na triagem |
| Os Profetas Bíblicos | Filmes | Host local/morto bloqueado na triagem |
| Outro Amor Fora do Tempo | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| PORTA DO CÉU | Filmes | Host local/morto bloqueado na triagem |
| Parada Inesperada | Filmes | Host local/morto bloqueado na triagem |
| Pelas Garotas e Pela Glória | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Perseguição Criminosa 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Persiana Cinema | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Family | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Iranian | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Korea | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| Peter Pan & Wendy (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Peter Pan (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Peter Rabbit (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pets: A Vida Secreta dos Bichos 2 Db | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pluto TV Action (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Action (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Action (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Bud & Terence (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Bud & Terence (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Bud & Terence (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Film (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Film (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Film (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Horror (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Horror (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Horror (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Humor (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Paranormal (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Paranormal (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Sci-Fi (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Sci-Fi (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Sci-Fi (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV Star Trek (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Pluto TV True Crime (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Por Cima do seu Cadáver | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pra Lá de Bagdá | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pra Lá de Bagdá 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Predadores Assasinos Db | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pregando o Amor | Filmes | Host local/morto bloqueado na triagem |
| Premonição 2 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Presos com o Demônio | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Projeto Extração | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pureza Sexual Adultério e masturbação | Filmes | Host local/morto bloqueado na triagem |
| REBEL RIDGE | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| REVELAÇÃO, POSIÇÃO, CONDIÇÃO E FUNÇÃO | Filmes | Host local/morto bloqueado na triagem |
| Rainha Ester | Filmes | Host local/morto bloqueado na triagem |
| Rakuten Viki Poland | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| Relacionamento Aberto | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Retaliação | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Robô Selvagem | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Roubo Cibernético: Bilhões em Bitcoins | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Rua do Medo: Rainha do Baile | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E01 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E02 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E03 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E04 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E05 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E06 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E07 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E08 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E09 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E10 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E13 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E01 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E03 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E04 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E05 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E06 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E07 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E08 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E09 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E10 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E01 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E02 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E03 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E08 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E09 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E10 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E11 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E01 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E02 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E03 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E04 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E05 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E06 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E07 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E10 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E11 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S04 E12 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S05 E01 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S05 E02 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Sacrifício de Abraão Serie Heróis da Bíblia | Filmes | Host local/morto bloqueado na triagem |
| Scorpion (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Scorpion (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Sede de Sangue | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Shaun o Carneiro: O Filme | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Sonar Bangla | Filmes | Canal estrangeiro fora da grade PT-BR (bangla) |
| Spider-Man 2 (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Spider-Man 3 (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Spider-Man: Across the Spider-Verse (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Spider-Man: No Way Home (Dublado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Star Trek: The Original Series (Sweden) | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Star Trek: The Original Series (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Star Trek: The Original Series (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Step Sisters | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Street Flow 3 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Sundance TV (Poland) | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| Swingers – Troca de Casais | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| TERRA SELVAGEM | Filmes | Host local/morto bloqueado na triagem |
| The New Detectives (Sweden) DK | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| The New Detectives (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| The Queen of Black Magic (Legendado PT-BR) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| The Wild Wild West (Sweden) NO | Filmes | Canal estrangeiro fora da grade PT-BR (sweden) |
| Thunderbolts | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Tomé - Suas dúvidas o levaram aos pés de Jesus | Filmes | Host local/morto bloqueado na triagem |
| Trust | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Tubarão Touro | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| UMA RAZÃO PARA CANTAR | Filmes | Host local/morto bloqueado na triagem |
| UMA VIDA QUE EXALA ADORAÇÃO | Filmes | Host local/morto bloqueado na triagem |
| Um Fiasco de Férias | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um Gato de Sorte | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um Natal Bem Jonas Brothers | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um Pai em Apuros | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um Tira da Pesada 4: Axel Foley | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um pouco de Fé | Filmes | Host local/morto bloqueado na triagem |
| Uma Chance para Viver | Filmes | Host local/morto bloqueado na triagem |
| Uma Noiva e Tanto | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Uma Nova Chance | Filmes | Host local/morto bloqueado na triagem |
| Uma Testemunha Nada Protegida | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ursinhos Assassinos | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VIRADA DO DESTINO | Filmes | Host local/morto bloqueado na triagem |
| Velocidade Total | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Velozes & Furiosos 10 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Venom: A Última Rodada | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Vida de Oração Eficaz | Filmes | Host local/morto bloqueado na triagem |
| William Tell: O Guerreiro | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Willy's Wonderland - Parque Maldito | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Zoolander | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| iFilm Arabic | Filmes | Canal estrangeiro fora da grade PT-BR (arabic) |
| iFilm Persian | Filmes | Canal estrangeiro fora da grade PT-BR (persian) |
| like Gecko) Chrome/152.0.0.0 Safari/537.36 | Variedades | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| Bollywood Classic Romania - Portugal (PT) | Filmes | Canal estrangeiro fora da grade PT-BR (romania) |
| BNR Nieuwsradio | Música | Canal estrangeiro fora da grade PT-BR (bnr nieuwsradio) |
| Bella Radio Tv | Música | Canal estrangeiro fora da grade PT-BR (bella radio) |
| Bellla e Monella TV | Música | Canal estrangeiro fora da grade PT-BR (bellla e monella) |
| Bibel TV Musik | Música | Canal estrangeiro fora da grade PT-BR (bibel tv) |
| DNO Radio - Nacional (BR) | Rádio | Canal estrangeiro fora da grade PT-BR (streektv) |
| FILMBOX+ Hits Romania | Música | Canal estrangeiro fora da grade PT-BR (romania) |
| GOOSEBUMPS 2: HALLOWEEN ASSOMBRADO | Música | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Giornale Radio Tv | Música | Canal estrangeiro fora da grade PT-BR (giornale radio) |
| KroneHit TV | Música | Canal estrangeiro fora da grade PT-BR (kronehit) |
| Kronehit Austria | Música | Canal estrangeiro fora da grade PT-BR (kronehit) |
| Mattos Nascimento Ao Vivo 2009 SOM LIVRE | Música | Host local/morto bloqueado na triagem |
| Nós Somos Zumbis | Música | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Radio MPA - Nacional (BR) | Rádio | Manifesto MPEG-DASH (.mpd) incompatível com TVs ES5 HLS |
| CULTURA DO REINO NA MÚSICA | Música | Host local/morto bloqueado na triagem |
| TV EVANGELIZA - Nacional (BR) | Canal Aberto | URL inválida ou sem protocolo HTTP/HTTPS |
| KISS | Música | URL inválida ou sem protocolo HTTP/HTTPS |
| GV NEWS | Noticiário | URL inválida ou sem protocolo HTTP/HTTPS |
| HORSE BRASIL CHANNEL | Esporte | URL inválida ou sem protocolo HTTP/HTTPS |
| PLAYBOY TV MWINFO (APENAS KODI) - Nacional (BR) | Canal Aberto | URL inválida ou sem protocolo HTTP/HTTPS |
| Redlight [COLOR | Variedades | URL inválida ou sem protocolo HTTP/HTTPS |
| PRIVATE TV | Variedades | URL inválida ou sem protocolo HTTP/HTTPS |
| SEXY SAT TV | Variedades | URL inválida ou sem protocolo HTTP/HTTPS |
| BRASILEIRINHAS TV | Variedades | URL inválida ou sem protocolo HTTP/HTTPS |
| Discovery Channel (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Discovery Kids (PT-BR) | Infantil | Host local/morto bloqueado na triagem |
| Discovery Turbo (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Discovery Home & Health (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Animal Planet (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Investigation Discovery ID (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Discovery Science (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Discovery Theater (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Discovery World (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| Food Network (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| TLC (PT-BR) | Variedades | Host local/morto bloqueado na triagem |
| HGTV (PT-BR) - Nacional (BR) | Canal Aberto | Host local/morto bloqueado na triagem |
| A CABANA | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O PARADOXO CLOVERFIELD - DUB - - 2018 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| SCOOBY-DOO & BATMAN: OS BRAVOS E DESTEMIDOS - DUB - (2018) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| THE POST: A GUERRA SECRETA - LEG - (2018) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VENDE-SE ESTA CASA - LEG - (2018) - Sergipe (SE) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A BELA E A FERA - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VOLDEMORT: ORIGINS OF THE HEIR - LEG - (2018) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A TORRE NEGRA - DUB - (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A MUMIA - LEG - (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| ALIEN: COVENANT - LEG | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| AMERICAN SATAN - LEG - (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| AO CAIR DA NOITE - DUB - 2017 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Dupla Explosiva - LEG | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| EXTRAORDINÁRIO - LEG - - 2017 | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| It: A Coisa - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| MEU MALVADO FAVORITO 3 - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O ESPAÇO ENTRE NOS - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O CIRCULO - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| OKJA - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O PODEROSO CHEFINHO - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Culto de Chucky - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| PIRATAS DO CARIBE – A VINGANÇA DE SALAZAR - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| PLANETA DOS MACACOS: A GUERRA - DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VELOZES & FURIOSOS 8 - LEG | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VIDA DUB | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Trabalho Sujo | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Moana – Um Mar de Aventuras (2017) | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Uma Aventura LEGO | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Doutor Estranho | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Animais Fantásticos e Onde Habitam | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| DEADPOOL DUB | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| As Branquelas | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Paizao | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Funcionario do Mes | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Uma Turma Do Barulho | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Esquadrão Suicida - DUB | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Penelope | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ricky Bobby - A Toda Velocidade | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Oliver! | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Simplesmente Alice | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Karate Kid 3 - O Desafio Final Filme | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Otario | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Nas Profundezas Do Mar Sem Fim | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Grande Hotel | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Balconista | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Uma Beleza de Salao | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Amigas com Dinheiro | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Hora do Rango | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Um homem fora de serie | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O Melhor Amigo da Noiva | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Tres Amores | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Tinha Que Ser Ele? | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Inveja Mata | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Meus Quinze Anos | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Juno | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Kong a ilha da caveira DUB | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Adeus; Amor | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A Volta dos Mortos Vivos | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| CARROS 3 - DUB - (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| LIGA DA JUSTIÇA - DUB - (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| IT: A COISA (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| DEATH NOTE (2017) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| 1x1 Avatar – A Lenda De Korra | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| 1x2 Avatar – A Lenda De Korra | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| 1x3 Avatar – A Lenda De Korra | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| PAI EM DOSE DUPLA 2 (DUB) | Filmes | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| LAST UPDATE 09-05-2025 H. 11.47 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| 11/06/2016 - Conferência da Família | Variedades | Host local/morto bloqueado na triagem |
| 112 Ukraine | Variedades | Canal estrangeiro fora da grade PT-BR (ukraine) |
| 14/08/2015 MSD | Variedades | Host local/morto bloqueado na triagem |
| A ALMA FARTA PISA O FAVO DE MEL | Variedades | Host local/morto bloqueado na triagem |
| A Diferença Entre um Vencedor e um Derrotado! O Caminho da Mudança 2016 | Variedades | Host local/morto bloqueado na triagem |
| A Grande Conviccao dos Santos | Variedades | Host local/morto bloqueado na triagem |
| A Grandeza de Deus | Variedades | Host local/morto bloqueado na triagem |
| A Ira Consequencial de Deus | Variedades | Host local/morto bloqueado na triagem |
| A LEPRA - PR HERNANE SANTOS - PARTE 1 - Paraná (PR) | Variedades | Host local/morto bloqueado na triagem |
| A LEPRA - PR HERNANE SANTOS - PARTE 2 - Paraná (PR) | Variedades | Host local/morto bloqueado na triagem |
| A Maravilhosa Graça | Variedades | Host local/morto bloqueado na triagem |
| A Religiao de Caim | Variedades | Host local/morto bloqueado na triagem |
| A SABEDORIA QUE VEM DO ALTO | Variedades | Host local/morto bloqueado na triagem |
| A Verdadeira Realidade do Homem Caído | Variedades | Host local/morto bloqueado na triagem |
| A Volta de Jesus | Variedades | Host local/morto bloqueado na triagem |
| A importancia do Entender | Variedades | Host local/morto bloqueado na triagem |
| A relacao entre fe e familia | Filmes | Host local/morto bloqueado na triagem |
| A visão do Profeta Isaías | Variedades | Host local/morto bloqueado na triagem |
| ABRA MÃO DO QUE TE PRENDE! | Variedades | Host local/morto bloqueado na triagem |
| ALVO CHURCH | Variedades | Host local/morto bloqueado na triagem |
| Adoracao Inexplicavel | Filmes | Host local/morto bloqueado na triagem |
| Al Arabiya Business | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| Alerta contra Satanismo na Familia | Variedades | Host local/morto bloqueado na triagem |
| Animais Fantásticos: Os Crimes de Grindelwald 16 NOV (2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| As Sete Dimensões | Variedades | Host local/morto bloqueado na triagem |
| As Sete Mentiras da Igreja Moderna | Variedades | Host local/morto bloqueado na triagem |
| As línguas estranhas cessaram? | Variedades | Host local/morto bloqueado na triagem |
| Avivamento a Maneira de Deus | Variedades | Host local/morto bloqueado na triagem |
| BLOOD IN BLOOD OUT/ VATOS LACOS | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| BONECO DE NEVE>(2017)TRAILER EM BREVE | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Bibel TV | Variedades | Canal estrangeiro fora da grade PT-BR (bibel tv) |
| Bibel TV Impuls - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (bibel tv) |
| Breve relato do sofrimento de Jesus | Variedades | Host local/morto bloqueado na triagem |
| Bruna Karla - Advogado Fiel | Variedades | Host local/morto bloqueado na triagem |
| CACADORES DE DEUS I | Variedades | Host local/morto bloqueado na triagem |
| CACADORES DE DEUS II | Variedades | Host local/morto bloqueado na triagem |
| CAFÉ COM PASTORES 2015 | Variedades | Host local/morto bloqueado na triagem |
| CASAMENTO | Variedades | Host local/morto bloqueado na triagem |
| CASAMENTO OU BRIGA DE GALO | Variedades | Host local/morto bloqueado na triagem |
| CGTN Pусский | Variedades | Canal estrangeiro fora da grade PT-BR (russian) |
| COMO SOBREVIVER OS DESAMORES DA VIDA | Variedades | Host local/morto bloqueado na triagem |
| COMPREENDENDO A IMPORTÂNCIA DE SER UM GUARDIÃO DO REINO | Variedades | Host local/morto bloqueado na triagem |
| CONFERENCIA PROFETICA 2013 | Variedades | Host local/morto bloqueado na triagem |
| CONHECER AO SENHOR | Variedades | Host local/morto bloqueado na triagem |
| CRISES EMOCIONAIS QUE TENTAM NOS TIRAR DA PRESENÇA DE DEUS | Variedades | Host local/morto bloqueado na triagem |
| CRUZADA DE AVIVAMENTO parte 1 | Variedades | Host local/morto bloqueado na triagem |
| CRUZADA DE AVIVAMENTO parte 2 | Variedades | Host local/morto bloqueado na triagem |
| CRUZADA DE AVIVAMENTO parte 3 | Variedades | Host local/morto bloqueado na triagem |
| CR - garabito tv | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| Cafe com Pastores 15/08/2015 | Variedades | Host local/morto bloqueado na triagem |
| Carabinieri | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| Casamento, DEMÔNIOS QUE POSSUÍRAM LÚCIFER PT1 | Variedades | Host local/morto bloqueado na triagem |
| Casamento, Divorcio e Novo Casamento | Variedades | Host local/morto bloqueado na triagem |
| Cassiane 25 Anos de Muito Louvor | Variedades | Host local/morto bloqueado na triagem |
| Cathedral International Londres 15/5/16 | Variedades | Host local/morto bloqueado na triagem |
| Cinquenta Tons de Liberdade 9 FEV (2018)TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Como Praticar a Vontade de Deus | Variedades | Host local/morto bloqueado na triagem |
| Como falar Efetivamente em Línguas | Variedades | Host local/morto bloqueado na triagem |
| Como saber qual e vontade de Deus pra Sua vida | Variedades | Host local/morto bloqueado na triagem |
| Como ser bem sucedido | Variedades | Host local/morto bloqueado na triagem |
| Conferência Atitude Radical | Variedades | Host local/morto bloqueado na triagem |
| Conferência Livres 2014 | Variedades | Host local/morto bloqueado na triagem |
| Congress Channel 1 Ⓨ | Variedades | Host local/morto bloqueado na triagem |
| Congress Channel 2 Ⓨ | Variedades | Host local/morto bloqueado na triagem |
| Congresso 1000 Homens 09/07/2016 | Variedades | Host local/morto bloqueado na triagem |
| Controle Suas Emoções Por Favor! Gerenciando Conflitos no Casamento 2016 | Variedades | Host local/morto bloqueado na triagem |
| Convicção dos Santos - Pr Hernane Santos | Variedades | Host local/morto bloqueado na triagem |
| Crucificados com Cristo | Variedades | Host local/morto bloqueado na triagem |
| Culto 02/10/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 04/09/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 04/12/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 06/11/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 09/10/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 11/09/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 13/11/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 20/11/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 23/10/2016 | Variedades | Host local/morto bloqueado na triagem |
| Culto 30/10/2016 | Variedades | Host local/morto bloqueado na triagem |
| Cura Divina | Variedades | Host local/morto bloqueado na triagem |
| DEADPOOL 2 // 31 MAI(2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| DESABILITANDO OS FUNDAMENTOS HUMANOS | Variedades | Host local/morto bloqueado na triagem |
| DESVIADO; EU!? | Variedades | Host local/morto bloqueado na triagem |
| DNA SACERDOTAL | Variedades | Host local/morto bloqueado na triagem |
| Depressao e Suicidio | Variedades | Host local/morto bloqueado na triagem |
| Deus Incomum | Variedades | Host local/morto bloqueado na triagem |
| Deus Pai | Variedades | Host local/morto bloqueado na triagem |
| Deus Triste | Variedades | Host local/morto bloqueado na triagem |
| Dilemas do casamento e sexo | Variedades | Host local/morto bloqueado na triagem |
| E JESUS TEM A SOLUCAO | Variedades | Host local/morto bloqueado na triagem |
| ESTE E O HOMEM QUE DEUS USA | Variedades | Host local/morto bloqueado na triagem |
| Enquanto Vc Não Casa Viva o Sobrenatural! Depois do Casamento | Variedades | Host local/morto bloqueado na triagem |
| Existe Casamento de Criança? Idade de Adulto e Cabeça de Rolinha | Variedades | Host local/morto bloqueado na triagem |
| Ezequias filho de Acaz | Variedades | Host local/morto bloqueado na triagem |
| FALHEI NA HORA | Variedades | Host local/morto bloqueado na triagem |
| FESTIVAL PROMESSAS REDE GLOBO COMPLETO EM - Nacional (BR) | Canal Aberto | Host local/morto bloqueado na triagem |
| FIRMES ATÉ O FIM | Variedades | Host local/morto bloqueado na triagem |
| FONTE AMARGA E FONTE DOCE | Variedades | Host local/morto bloqueado na triagem |
| FUNDAMENTOS BÍBLICOS DA MISSÃO AOS POVOS | Variedades | Host local/morto bloqueado na triagem |
| Ficar Velho é Obrigatório Ficar Maduro é Opcional! Quer Ser um Vencedor? | Variedades | Host local/morto bloqueado na triagem |
| Função da Igreja: Atacar o Inferno! | Variedades | Host local/morto bloqueado na triagem |
| GENTE FELIZ | Variedades | Host local/morto bloqueado na triagem |
| GUERREIROS DO FUTURO | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| GYM | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Abílio Santana (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Adão Santos (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Angelo Galvão (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Bruno Hassan (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Elizeu Rodrigues (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Elson de Assis (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Gilmar Santos (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Marco Feliciano (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Napoleão Falcão (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Yossef Akiva (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| HALLOWEEN | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| HOTEL TRANSILVÂNIA 3: FÉRIAS MONSTRUOSAS | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Honra na Família | Variedades | Host local/morto bloqueado na triagem |
| IGREJA DE ÉFESO PRIMEIRO AMOR | Variedades | Host local/morto bloqueado na triagem |
| JARDIM FECHADO , FONTE SELADA E MANANCIAL RECLUSO | Variedades | Host local/morto bloqueado na triagem |
| JOSÉ DE ARIMATEIA O INVESTIDOR DO CORPO | Variedades | Host local/morto bloqueado na triagem |
| Jumanji: Bem-Vindo à Selva | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Leve vida para sua casa. Leve Jesus! (21/02/2016) | Variedades | Host local/morto bloqueado na triagem |
| MAZE RUNNER: A CURA MORTAL | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| MENTE DE OVELHA OU MENTE DE REI? | Variedades | Host local/morto bloqueado na triagem |
| Manias no Casamento | Variedades | Host local/morto bloqueado na triagem |
| Maze Runner: A Cura Mortal 25 JAN (2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Ministerio Livres Para Adorar - Pra Que Outros Possam Viver | Variedades | Host local/morto bloqueado na triagem |
| MultiVox La India (SUB/IA DUB) | Variedades | Canal estrangeiro fora da grade PT-BR (hindi) |
| Nívea Soares - Gloria e Honra | Variedades | Host local/morto bloqueado na triagem |
| O Anseio Furioso de Deus | Variedades | Host local/morto bloqueado na triagem |
| O CHEIRO DO PASSADO | Variedades | Host local/morto bloqueado na triagem |
| O DESERTO E SO O COMECO | Variedades | Host local/morto bloqueado na triagem |
| O FEITIÇO DO NATAL | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O JOSÉ DAS MUDANÇAS | Variedades | Host local/morto bloqueado na triagem |
| O Juizo de Deus | Variedades | Host local/morto bloqueado na triagem |
| O Kabod de Deus | Variedades | Host local/morto bloqueado na triagem |
| O QUE ACONTECE COM A NOSSA CHEGADO NO AMBIENTE | Variedades | Host local/morto bloqueado na triagem |
| O Que Fazer Quando Nossos Sonhos sao Adiados? | Variedades | Host local/morto bloqueado na triagem |
| O REINO CONFRONTA A RELIGIÃO | Variedades | Host local/morto bloqueado na triagem |
| O Retorno de Cristo em Nosso Tempo | Variedades | Host local/morto bloqueado na triagem |
| O Terrivel Juizo de Deus | Variedades | Host local/morto bloqueado na triagem |
| O Tribunal de Cristo - Pr Hernane Santos | Variedades | Host local/morto bloqueado na triagem |
| O VALOR DA VIDA | Variedades | Host local/morto bloqueado na triagem |
| O encontro de Jesus com a mulher siro-fenIcia | Variedades | Host local/morto bloqueado na triagem |
| O endemoninhado gadareno | Variedades | Host local/morto bloqueado na triagem |
| O primeiro amor | Variedades | Host local/morto bloqueado na triagem |
| Orações que Deus Ouve | Variedades | Host local/morto bloqueado na triagem |
| Ortodoxia e Paixao | Variedades | Host local/morto bloqueado na triagem |
| Os Incríveis 2 //28 JUN (2018)TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Os tres tipos de fe | Variedades | Host local/morto bloqueado na triagem |
| Ou Vc Muda Ou Deus Muda! | Variedades | Host local/morto bloqueado na triagem |
| Ou Você Chora, Ou Vai a Luta | Esporte | Host local/morto bloqueado na triagem |
| PALAVRA DURA DE OUVIR | Variedades | Host local/morto bloqueado na triagem |
| PARA TODOS OS GAROTOS QUE JÁ AMEI | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| PRAZER OU INTIMIDADE? O QUE A IGREJA ESTA GERANDO | Variedades | Host local/morto bloqueado na triagem |
| PROCESSOS DA VISÃO | Variedades | Host local/morto bloqueado na triagem |
| PTS Taigi (公視台語台) Ⓨ Ⓖ | Variedades | Host local/morto bloqueado na triagem |
| Pantera Negra 15 FEV(2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Para Deixar de Ser Homem Não Precisa Se Tornar Gay | Variedades | Host local/morto bloqueado na triagem |
| Para o Mundo Ver | Variedades | Host local/morto bloqueado na triagem |
| Para se ver a Glória de Deus, Precisa Haver Mudança | Variedades | Host local/morto bloqueado na triagem |
| Passion-HD11 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Passion-HD6 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Pier Cuts: "Cristo Encarnado" | Variedades | Host local/morto bloqueado na triagem |
| Pra que outros possam Viver | Variedades | Host local/morto bloqueado na triagem |
| Promessa de DEUS para Abraão | Variedades | Host local/morto bloqueado na triagem |
| QUANDO ACONTECERÃO ESSAS COISAS? | Variedades | Host local/morto bloqueado na triagem |
| QUANDO MORRE O AMOR | Variedades | Host local/morto bloqueado na triagem |
| QUATRO HISTÓRIAS | Variedades | Host local/morto bloqueado na triagem |
| QUEM TEM OUVIDOS OUÇA | Variedades | Host local/morto bloqueado na triagem |
| QUERER É DECIDIR | Variedades | Host local/morto bloqueado na triagem |
| Qual e o fato que ira destravar o milagre em sua vida | Variedades | Host local/morto bloqueado na triagem |
| Qual o Segredo do Sucesso? Temor do Senhor e Andar nos Caminhos de Deus? | Variedades | Host local/morto bloqueado na triagem |
| Quando Sua História Passa por Jesus o Desfecho é Totalmente Diferente! | Variedades | Host local/morto bloqueado na triagem |
| Quando as coisas vao mal | Variedades | Host local/morto bloqueado na triagem |
| Quem sou eu | Variedades | Host local/morto bloqueado na triagem |
| Quem é você? | Variedades | Host local/morto bloqueado na triagem |
| REFAZENDO AS PRIORIDADES | Variedades | Host local/morto bloqueado na triagem |
| REIS OU PAIS, O QUE REALMENTE QUEREMOS? | Variedades | Host local/morto bloqueado na triagem |
| REMINDO A TERRA DE SIQUEM | Variedades | Host local/morto bloqueado na triagem |
| Regras Para Um Casamento Feliz | Variedades | Host local/morto bloqueado na triagem |
| S01 E05 Aguarde | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E06 Aguarde | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E07 Aguarde | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E07 aguarde | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E11 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E114 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E12 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E14 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E15 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E16 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E17 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E18 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E19 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E20 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E22 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E25 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S01 E26 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E02 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S02 E12 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E04 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E05 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E06 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E07 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E12 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S03 E13 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S05 E03 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S05 E04 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| S05 E05 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| SBC Saudi Arabia | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| SE EU SOUBESSE, FARIA DIFERENTE - Sergipe (SE) | Variedades | Host local/morto bloqueado na triagem |
| SE LIVRANDO DA CULPA - Sergipe (SE) | Variedades | Host local/morto bloqueado na triagem |
| SEGUE O HOMEM COM O CÂNTARO DE ÁGUA | Variedades | Host local/morto bloqueado na triagem |
| SEXY POR ACIDENTE | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| SIERRA BURGESS É UMA LOSER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| SOFRIMENTO AVIVA BRASIL 2015 | Variedades | Host local/morto bloqueado na triagem |
| SOFRIMENTO JARDIMCOMDEUS | Variedades | Host local/morto bloqueado na triagem |
| SOL DA MEIA-NOITE | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Senhor porque sofremos? | Variedades | Host local/morto bloqueado na triagem |
| South Park (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Cartman Collection (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Cartman Collection (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Cartman Collection (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kenny Collection (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kenny Collection (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kenny Collection (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kyle Collection (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kyle Collection (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Kyle Collection (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Stan Collection (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Stan Collection (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Stan Collection (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| TOMB RAIDER – A ORIGEM | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| TOQUE NO ALTAR DVD Restituicao | Variedades | Host local/morto bloqueado na triagem |
| TRANSFERINDO A UNÇÃO | Variedades | Host local/morto bloqueado na triagem |
| TRT Arabi | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| TRT Kurdî | Variedades | Canal estrangeiro fora da grade PT-BR (kurd) |
| TRT Türk | Variedades | Canal estrangeiro fora da grade PT-BR (türk) |
| TTV Main Channel (臺灣電視台) Ⓨ Ⓖ - Nacional (BR) | Canal Aberto | Host local/morto bloqueado na triagem |
| TV BRICS / Rússia 2 - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (russian) |
| TV BRICS / legenda em chinês 2 - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (chinese) |
| TaiwanPlus Ⓨ | Variedades | Host local/morto bloqueado na triagem |
| Temporada 1 - Episódio 01 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 03 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 04 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 05 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 06 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 07 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 08 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 09 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 10 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 11 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 12 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 13 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 14 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 15 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 16 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 17 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 18 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 19 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 20 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Temporada 1 - Episódio 22 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Thai PBS | Variedades | Canal estrangeiro fora da grade PT-BR (thai) |
| Todos vamos morrer | Variedades | Host local/morto bloqueado na triagem |
| Tomb Raider - A Origem 15 MAR (2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Trazendo a Arca Ao Vivo No Maracanazinho | Variedades | Host local/morto bloqueado na triagem |
| Turkmen Owazy | Variedades | Canal estrangeiro fora da grade PT-BR (turkmen) |
| UMADC 2015 | Variedades | Host local/morto bloqueado na triagem |
| UMADEB 2016 | Variedades | Host local/morto bloqueado na triagem |
| VAI PORQUE EU JA ORDENEI | Variedades | Host local/morto bloqueado na triagem |
| VENOM | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VERDADES E A MENSAGEM DA CRUZ | Variedades | Host local/morto bloqueado na triagem |
| VIDA SOBRE OSSOS SECOS | Variedades | Host local/morto bloqueado na triagem |
| VINGANÇA | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VIZINHA LINGUARUDA | Variedades | Host local/morto bloqueado na triagem |
| VOCE COLHE O QUE PLANTA | Variedades | Host local/morto bloqueado na triagem |
| VOLTEMOS A ORACAO | Filmes | Host local/morto bloqueado na triagem |
| Va Pregue e Morra | Variedades | Host local/morto bloqueado na triagem |
| Vencer os desafios | Variedades | Host local/morto bloqueado na triagem |
| Vida de Oracao Eficaz | Filmes | Host local/morto bloqueado na triagem |
| Vingadores: Guerra Infinita 26 ABR (2018)TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Voce Colhe o que Planta | Variedades | Host local/morto bloqueado na triagem |
| Voce Tem as Ferramentas Necessárias para Ter um Relacionamento Sólido? | Variedades | Host local/morto bloqueado na triagem |
| Você é um Leproso? A Lepra que a Sua Família Vê O Mundo também Vê? | Variedades | Host local/morto bloqueado na triagem |
| Voldemort: Origins of the Heir 13 JAN (2018) TRAILER | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Vontade de Deus | Variedades | Host local/morto bloqueado na triagem |
| Whatsapp ou Palavra de Deus? Tua Casa tá Edificada na Rocha ou na Areia? | Variedades | Host local/morto bloqueado na triagem |
| X-Men: Os Novos Mutantes 13 abr (2018) trailer | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| AXN Poland | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| B4U Bhojpuri | Variedades | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| B4U Bhojpuri Plus | Variedades | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| Bhojpuri Cinema | Filmes | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| Cinemaraton Plus (1080i) | Filmes | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| Epic Bhojpuri Digital | Variedades | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| FILMBOX+ Festival | Filmes | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| HBO 2 (Poland) | Filmes | Canal estrangeiro fora da grade PT-BR (poland) |
| Mireasa | Variedades | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| Nostalgia TV | Variedades | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| Sundance TV (Poland) - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (poland) |
| like Gecko) Chrome/130.0.0.0 Safari/537.36" group-title="Movies / Movies",Nashe Lubimoe Kino Ukraine | Filmes | Canal estrangeiro fora da grade PT-BR (ukraine) |
| like Gecko) Chrome/149.0.0.0 Safari/537.36" group-title="Movies / Movies",Kino 1 (Ukraine) | Filmes | Canal estrangeiro fora da grade PT-BR (ukraine) |
| like Gecko) Chrome/152.0.0.0 Safari/537.36" group-title="Movies / Movies",FILMBOX+ One Romania | Filmes | Canal estrangeiro fora da grade PT-BR (romania) |
| Bibel TV Musik - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (bibel tv) |
| Cartoon Network (Pakistan) | Infantil | Canal estrangeiro fora da grade PT-BR (pakistan) |
| Cartoon Network Arabic | Infantil | Canal estrangeiro fora da grade PT-BR (arabic) |
| Cartoon Network Asia Thailand | Infantil | Canal estrangeiro fora da grade PT-BR (thai) |
| Cartoon Network CEE Czech Republic | Infantil | Canal estrangeiro fora da grade PT-BR (czech) |
| Cartoon Network CEE Poland | Infantil | Canal estrangeiro fora da grade PT-BR (poland) |
| Cartoon Network CEE Ukraine | Infantil | Canal estrangeiro fora da grade PT-BR (ukraine) |
| Não Desanime! Jesus Quer Lavar Seus Pés Pois Vc É Muito Importante p/ Deus! | Infantil | Host local/morto bloqueado na triagem |
| Temp. 28 - Epi. 21 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Al Arabiya العربية | Variedades | Canal estrangeiro fora da grade PT-BR (arabi) |
| Antena 3 CNN - Romênia | Noticiário | Canal estrangeiro fora da grade PT-BR (antenaplay.ro) |
| CGTN العربية | Variedades | Canal estrangeiro fora da grade PT-BR (arabic) |
| CTV News Channel (中視新聞台) Ⓨ | Noticiário | Host local/morto bloqueado na triagem |
| Euronews EN | Noticiário | Host local/morto bloqueado na triagem |
| FTV News (民視新聞台) Ⓨ | Noticiário | Host local/morto bloqueado na triagem |
| France 24 العربية Ⓨ | Noticiário | Canal estrangeiro fora da grade PT-BR (arabic) |
| Russia Today Ⓖ | Variedades | Canal estrangeiro fora da grade PT-BR (russia) |
| Sky News Arabia | Noticiário | Canal estrangeiro fora da grade PT-BR (arabi) |
| TTV News (台視新聞台) Ⓨ | Noticiário | Host local/morto bloqueado na triagem |
| AS DUAS TESTEMUNHAS O FOGO E A ÁGUA | Variedades | Host local/morto bloqueado na triagem |
| CARREGANDO OS ENCARGOS DE DEUS | Variedades | Host local/morto bloqueado na triagem |
| CIRCULO DE FOGO: A REVOLTA | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| CULTO DOMINGO NOITE - 10-07-16 | Variedades | Host local/morto bloqueado na triagem |
| CULTO DOMINGO NOITE - 22-05-2016 | Variedades | Host local/morto bloqueado na triagem |
| Círculo de Fogo: A Revolta 26 MAR (2018) TraileR | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| GERANDO GOVERNO NA TERRA | Variedades | Host local/morto bloqueado na triagem |
| Introducao a Teologia | Variedades | Host local/morto bloqueado na triagem |
| JESUS FOI TENTADO NÓS TB SEREMOS | Variedades | Host local/morto bloqueado na triagem |
| MESTRE DE ENSINO E NAO DE EXIBICAO | Variedades | Host local/morto bloqueado na triagem |
| South Park (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| Temporada 1 - Episódio 21 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| VOcE Tem Vergonha da Sua Nudez? Vc é um Homem ou uma Mulher de Vidro? | Variedades | Host local/morto bloqueado na triagem |
| Voce Prefere Ficar Acomodado no Problema? Corra Atrás! Procure Jesus! | Variedades | Host local/morto bloqueado na triagem |
| Você Chegou no Seu Limite! Clame a Deus e Ele Virá ao Seu Socorro | Variedades | Host local/morto bloqueado na triagem |
| Você Chegou no Seu Limite?! Clame a Deus e Ele Virá ao Seu Socorro! | Variedades | Host local/morto bloqueado na triagem |
| NH Tamil Gold | Variedades | Canal estrangeiro fora da grade PT-BR (tamil) |
| A compungida dor do Arrependimento | Variedades | Host local/morto bloqueado na triagem |
| ARREPENDIMENTO DAS OBRAS MORTAS | Variedades | Host local/morto bloqueado na triagem |
| Acertando o Pecado em Cheio | Variedades | Host local/morto bloqueado na triagem |
| Adult 8 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| BATISMO DE AMOR | Variedades | Host local/morto bloqueado na triagem |
| BOONE - O CAÇADOR DE RECOMPENSAS | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| COOPERADORES DE DEUS O FUNDAMENTO CORRETO | Variedades | Host local/morto bloqueado na triagem |
| Casei Com a Pessoa Errada e ai | Variedades | Host local/morto bloqueado na triagem |
| Conferencia Profetica Clamor pelas Nacoes 2016 | Variedades | Host local/morto bloqueado na triagem |
| Deus Abandonou o Brasil - Nacional (BR) | Canal Aberto | Host local/morto bloqueado na triagem |
| Do Altar ao Cemitério? Seu Egoísmo Permite? Seu Casamento Vai p/ Lá | Variedades | Host local/morto bloqueado na triagem |
| E Possivel Vencer o Pecado? | Variedades | Host local/morto bloqueado na triagem |
| Experimentando a Sua Presença | Variedades | Host local/morto bloqueado na triagem |
| F E R N A N D I N H O - Festival Promessas 2015 | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Marco Feliciano "Manhã Missionária" (PlaylisTV) | Variedades | Host local/morto bloqueado na triagem |
| HUMILDADE OU SOBERBA, O QUE NÓS ESTAMOS GERANDO? | Variedades | Host local/morto bloqueado na triagem |
| Juliano Son e Heloisa Rosa Vai Valer a Pena | Variedades | Host local/morto bloqueado na triagem |
| Justificacao pela fé | Filmes | Host local/morto bloqueado na triagem |
| MEGATUBARÃO | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| MOVIDO PELA ANGUSTIA (Neemias) | Variedades | Host local/morto bloqueado na triagem |
| NA MESMA CASA PELA MESMA CAUSA | Variedades | Host local/morto bloqueado na triagem |
| NÃO EXISTE NINGUÉM PERFEITO! | Variedades | Host local/morto bloqueado na triagem |
| Não Basta Ser Virgem! Teu Fogo é Capaz de Durar Quanto Tempo? | Variedades | Host local/morto bloqueado na triagem |
| O Arrebatamento e a Grande Tribulacao | Filmes | Host local/morto bloqueado na triagem |
| O Arrependimento de Nínive | Variedades | Host local/morto bloqueado na triagem |
| O Iminente Arrebatamento da Igreja | Variedades | Host local/morto bloqueado na triagem |
| O Pecado e a Santidade de Deus | Variedades | Host local/morto bloqueado na triagem |
| O QUE E PERMITIDO E O QUE E PLANEJADO POR DEUS | Variedades | Host local/morto bloqueado na triagem |
| O Sucesso de uma FamIlia Depende da SaUde Emocional dos Seus IndivIduos 2016 | Variedades | Host local/morto bloqueado na triagem |
| PAIS PERDIDOS, FILHOS OPRIMIDOS | Variedades | Host local/morto bloqueado na triagem |
| PREPARADOS PARA A BATALHA | Variedades | Host local/morto bloqueado na triagem |
| Pecados para a Morte | Variedades | Host local/morto bloqueado na triagem |
| Quando a tempestade se repete | Variedades | Host local/morto bloqueado na triagem |
| ROMPENDO O ODRE E DERRAMANDO O VINHO | Variedades | Host local/morto bloqueado na triagem |
| RUTE DE PEBLEIA A PRINCESA | Variedades | Host local/morto bloqueado na triagem |
| Revestimento de Poder e Unção | Variedades | Host local/morto bloqueado na triagem |
| SUPORTAR É VENCER | Variedades | Host local/morto bloqueado na triagem |
| Seja Livre da Religião! Rompendo com Sistemas Onde Fomos Criados! | Variedades | Host local/morto bloqueado na triagem |
| TRAI MEU PARCEIRO E AGORA..PEÇO PERDÃO | Variedades | Host local/morto bloqueado na triagem |
| Temporada 1 - Episódio 02 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| ULKE TURKEY | Variedades | Canal estrangeiro fora da grade PT-BR (turkey) |
| VENDEDORES DE POMBAS | Variedades | Host local/morto bloqueado na triagem |
| Vc Faz Acepção de Pessoas? | Variedades | Host local/morto bloqueado na triagem |
| Vc Prefere o Sucesso ou Fracasso? Cuidado com as Pessoas que Te Cercam! | Variedades | Host local/morto bloqueado na triagem |
| Vc Quer Ter Sucesso ou Fracasso? Cuidado com as Pessoas que Te Cercam | Variedades | Host local/morto bloqueado na triagem |
| Amor Bandido - Nacional (BR) | Canal Aberto | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| WOW Kidz | Variedades | Canal estrangeiro fora da grade PT-BR (hindi) |
| WOW Kidz Tamil | Variedades | Canal estrangeiro fora da grade PT-BR (tamil) |
| WOW Kidz Telugu | Variedades | Canal estrangeiro fora da grade PT-BR (telugu) |
| A Babilonia Vai Cair | Variedades | Host local/morto bloqueado na triagem |
| A Peneira do Senhor | Variedades | Host local/morto bloqueado na triagem |
| APRIMORANDO A CONSCIÊNCIA DO SERVIÇO | Variedades | Host local/morto bloqueado na triagem |
| Amor Paciente | Variedades | Host local/morto bloqueado na triagem |
| CRESCENDO NO REINO I | Variedades | Host local/morto bloqueado na triagem |
| CRESCENDO NO REINO II | Variedades | Host local/morto bloqueado na triagem |
| Casamento, DEMÔNIOS QUE POSSUÍRAM LÚCIFER PT2 | Variedades | Host local/morto bloqueado na triagem |
| Consciência Limpa | Variedades | Host local/morto bloqueado na triagem |
| Culto 23/11/2016 | Variedades | Host local/morto bloqueado na triagem |
| DESMASCARANDO LEVIATÃ/ UNÇÃO MINISTERIAL 2016 | Variedades | Host local/morto bloqueado na triagem |
| ESCOLHAS COMPROMETEDORAS | Variedades | Host local/morto bloqueado na triagem |
| Escatologia Profetica Parte IV | Variedades | Host local/morto bloqueado na triagem |
| Escola de Mestres O Alvo Church parte I | Variedades | Host local/morto bloqueado na triagem |
| Escola de Mestres O Alvo Church parte II | Variedades | Host local/morto bloqueado na triagem |
| Gideões 2018 / Pr. Junior Trovão (PlaylisTV) | Infantil | Host local/morto bloqueado na triagem |
| KTV Al Arabi - Nacional (BR) | Canal Aberto | Canal estrangeiro fora da grade PT-BR (arabi) |
| Mariana Valadão - Vai Brilhar | Variedades | Host local/morto bloqueado na triagem |
| Mattos Nascimento - DVD Ao Vivo | Variedades | Host local/morto bloqueado na triagem |
| O ESCORPIÃO REI: O LIVRO DAS ALMAS | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| O VALOR DA PERSISTÊNCIA | Variedades | Host local/morto bloqueado na triagem |
| OS EUNUCOS DO REINO | Variedades | Host local/morto bloqueado na triagem |
| Paternidade de DEUS - Acautelai-vos dos Cães | Variedades | Host local/morto bloqueado na triagem |
| Persiana Rap | Variedades | Canal estrangeiro fora da grade PT-BR (persian) |
| Persiana Turkiye | Variedades | Canal estrangeiro fora da grade PT-BR (persian) |
| Quem Quer Dá um Jeito Quem Não Quer Dá uma Desculpa! Você Decide! | Variedades | Host local/morto bloqueado na triagem |
| Quer Resolver Problemas ? Conversando a Gente Se Entende | Variedades | Host local/morto bloqueado na triagem |
| South Park: Butters Collection (Sweden) | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Butters Collection (Sweden) DK | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| South Park: Butters Collection (Sweden) NO | Variedades | Canal estrangeiro fora da grade PT-BR (sweden) |
| UM JESUS QUE NASCE TODO DIA | Variedades | Host local/morto bloqueado na triagem |
| Voce se Sente Habilitado para Vencer Dificuldades | Variedades | Host local/morto bloqueado na triagem |
| Oscar Movies Bhojpuri | Filmes | Canal estrangeiro fora da grade PT-BR (bhojpuri) |
| Hanyou no Yashahime: Sengoku Otogizoushi Episódio 2 | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Kids Ukraine – Pluto TV | Infantil | Canal estrangeiro fora da grade PT-BR (ukraine) |
| VOCE E CAPAZ DE TUDO PRA RESOLVER UM PROBLEMA??? | Variedades | Host local/morto bloqueado na triagem |
| Turkmen Sport | Esporte | Canal estrangeiro fora da grade PT-BR (turkmen) |
| A Doce Presenca do Espírito Santo | Variedades | Host local/morto bloqueado na triagem |
| Apostasia - Pr Hernane Santos | Variedades | Host local/morto bloqueado na triagem |
| CRISTO EM VÓS A ESPERANÇA DA GLÓRIA | Variedades | Host local/morto bloqueado na triagem |
| Casamento o Maior Espetáculo do Amor | Variedades | Host local/morto bloqueado na triagem |
| Casamento, Comunhão com o Espirito Santo | Variedades | Host local/morto bloqueado na triagem |
| Casamento, O PERIGO DA FRIEZA ESPIRITUAL | Variedades | Host local/morto bloqueado na triagem |
| DVD "Mais um dia" - Livres / Juliano Son ao Vivo em São Paulo | Variedades | Host local/morto bloqueado na triagem |
| HOMEM-FORMIGA E A VESPA | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| Nao ignore o Espirito Santo | Variedades | Host local/morto bloqueado na triagem |
| Não Entristeça o Espírito Santo | Variedades | Host local/morto bloqueado na triagem |
| O Derramar do Espírito Santo | Variedades | Host local/morto bloqueado na triagem |
| O Dom do Espírito Santo | Variedades | Host local/morto bloqueado na triagem |
| O PERIGOSO EVANGELHO DA PROSPERIDADE | Variedades | Host local/morto bloqueado na triagem |
| Relacionamento com o Espírito Santo | Variedades | Host local/morto bloqueado na triagem |
| Segredo Para Uma Vida Abençoada - "Prioridade Minha Esposa" | Variedades | Host local/morto bloqueado na triagem |
| Trate o Espirito Santo Como Uma Pessoa | Variedades | Host local/morto bloqueado na triagem |
| Spacetoon Turkey | Infantil | Canal estrangeiro fora da grade PT-BR (turkey) |
| A lição de ter alegria no Senhor | Variedades | Host local/morto bloqueado na triagem |
| CAFE PASTORES OUTUBRO 2014 | Variedades | Host local/morto bloqueado na triagem |
| Jurassic World: Reino Ameaçado 22 JUN (2018) TRAILER - Portugal (PT) | Variedades | Arquivo VOD estático (.mp4/.mkv) infiltrado em lista de canal ao vivo |
| A TRAGEDIA DA GRAÇA MODERNA - PR. HERNANE SANTOS - Paraná (PR) | Variedades | Host local/morto bloqueado na triagem |
| ACORDA! a tua ficha tem que cair | Variedades | Host local/morto bloqueado na triagem |
| Rede Meio Norte - Teresina (PI) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Astral TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Bem Mais TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Coletiva TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| ConecTV Brasil - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Brasil - Nacional (BR)') |
| Demais TV Brasil - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Brasil - Nacional (BR)') |
| NGT - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Rede Brasil - Belém (PA) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Rede Brasil - Nacional (BR)') |
| Rede NGT - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SIC TV Rondônia - Porto Velho (RO) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TCM 10 - Mossoró (RN) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TOP MIX TV 03 - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| TV Canal 72 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Gramado - Gramado (RS) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Marajoara - Belém (PA) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TV Sao Raimundo - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Sul Bahia (320p) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| UMA TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Unisul TV Santa Catarina - Tubarão (SC) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Coreano by CJ ENM - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| The Pet Collective Brazil - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Wired2Fish TV / Plex 2 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Rede CNT - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Antenna Sicilia - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Mi Tv Clasica - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| NOW 70s - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TVI - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TVitapé - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| V+ TVI - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| CANAL ONCE - Nacional (BR) | Canal Aberto | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| Omroep Tilburg - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| BandNews TV | Noticiário | Duplicado/Copiado (mesmo stream de 'Band - Nacional (BR)') |
| VEJA+ TV Notícias | Noticiário | Timeout (servidor não respondeu em 5s) |
| CNN Brasil Money | Noticiário | Duplicado/Copiado (mesmo stream de 'CNN Brasil') |
| Times Brasil | Noticiário | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TV A Folha | Noticiário | Sub-playlist HLS quebrada (HTTP 404) |
| TV Sim Cachoeiro | Noticiário | HTTP 404 |
| BM&C News | Noticiário | Timeout (servidor não respondeu em 5s) |
| Euronews Portuguese | Noticiário | Timeout (servidor não respondeu em 5s) |
| Pluto TV Canal UOL | Noticiário | Timeout (servidor não respondeu em 5s) |
| Pluto TV Record News | Noticiário | Duplicado/Copiado (mesmo stream de 'Record Juara - Juara (MT)') |
| CNN Portugal - Portugal (PT) | Noticiário | Timeout (servidor não respondeu em 5s) |
| Top Barça | Esporte | Timeout (servidor não respondeu em 5s) |
| Pluto TV Retro | Música | Timeout (servidor não respondeu em 5s) |
| RFPtv | Música | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TV Cidade Música Brasil | Música | Timeout (servidor não respondeu em 5s) |
| Music Box Brazil - Portugal (PT) | Música | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Pluto TV Paisagens por Stingray | Música | Timeout (servidor não respondeu em 5s) |
| NOW Rock | Música | Timeout (servidor não respondeu em 5s) |
| Radio Yguazú TV | Música | Timeout (servidor não respondeu em 5s) |
| Radio DOC Tv | Música | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Radio Montecarlo TV Ⓖ | Música | Timeout (servidor não respondeu em 5s) |
| Feliz FM 92.9 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Radio Forró - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Radio Empire Taormina - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| BET Pluto TV | Variedades | Timeout (servidor não respondeu em 5s) |
| MNTV Brasil - Nacional (BR) | Canal Aberto | HTTP 404 |
| Rede SPTV - São Paulo (SP) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Rede SPTV Brasil - São Paulo (SP)') |
| Rede TV! Mais - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'RedeTV! - Nacional (BR)') |
| SBT Nova Mutum - Nova Mutum (MT) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'SBT - Nacional (BR)') |
| TV Brasil Oeste - Cuiabá (MT) | Canal Aberto | HTTP 403 |
| TV Fronteira Paulista - Presidente Prudente (SP) | Canal Aberto | HTTP 404 |
| TV Galega / Blumenau SC Brasil - link 2 - Blumenau (SC) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Galega - Blumenau (SC)') |
| TV Cultura Fast (FPA) - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Câmara - Brasília (DF) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| TV Gazeta SP (Servidor 186) - São Paulo (SP) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Gazeta - São Paulo (SP)') |
| TV Rá Tim Bum - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rede Gospel - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'EUTV - Nacional (BR)') |
| TV Canção Nova - Cachoeira Paulista (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Vianney - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Gusto TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Inazuma Eleven Go - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Rakuten VIKI - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| ONCE - Nacional (BR) | Canal Aberto | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| Canal Malaga - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Canal Málaga - Nacional (BR)') |
| Antena SUR - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Corfu TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Euro Tv - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Foro TV - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Multimedios CR - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Telecentro 2 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Telegela - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TLT Molise - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV 2000 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV33 Bolzano - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| USA Today - Plex - Internacional | Canal Aberto | Sub-playlist HLS inválida ou sem segmentos ativos |
| W24 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| 🇮🇶 IRAQUE - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Gusto TV - Local Now - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| InSight TV - Austrália - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| La7 - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Las Estrellas - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'LAS ESTRELLAS (MX) - Nacional (BR)') |
| Law & Crime 3 - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 400) |
| Ryan and Friends - Austrália - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| WeatherNation USA - Internacional | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| 🇲🇦 MARROCOS - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| NASA TV Espaço (HTTPS Nuvem) - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| Retrô Cartoon Clássicos | Infantil | HTTP 404 |
| Retro Cartoon | Infantil | Timeout (servidor não respondeu em 5s) |
| Nickelodeon Toons | Infantil | Timeout (servidor não respondeu em 5s) |
| Toon Googles TG Brasil 3 | Infantil | Timeout (servidor não respondeu em 5s) |
| Gospel Cartoon | Infantil | Timeout (servidor não respondeu em 5s) |
| Tooncast Argentina | Infantil | HTTP 403 |
| Naruto | Infantil | Timeout (servidor não respondeu em 5s) |
| Turma da Mônica | Infantil | Timeout (servidor não respondeu em 5s) |
| Kartoon Channel! 6 | Infantil | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Pluto TV Anime Ação | Infantil | Timeout (servidor não respondeu em 5s) |
| Nickelodeon iCarly | Infantil | Timeout (servidor não respondeu em 5s) |
| Bob Esponja Calça Quadrada | Infantil | Timeout (servidor não respondeu em 5s) |
| Death Note | Infantil | Timeout (servidor não respondeu em 5s) |
| Cocoricó | Infantil | Timeout (servidor não respondeu em 5s) |
| Super Onze | Infantil | Timeout (servidor não respondeu em 5s) |
| Moranguinho | Infantil | Timeout (servidor não respondeu em 5s) |
| PAW Patrol Patrulha Canina | Infantil | Timeout (servidor não respondeu em 5s) |
| Naruto Shippuden | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Desenhos Clássicos | Infantil | Timeout (servidor não respondeu em 5s) |
| Boruto: Naruto Next Generations | Infantil | Timeout (servidor não respondeu em 5s) |
| Hunter x Hunter | Infantil | Timeout (servidor não respondeu em 5s) |
| Inuyasha | Infantil | Timeout (servidor não respondeu em 5s) |
| JoJo’s Bizarre Adventure | Infantil | Timeout (servidor não respondeu em 5s) |
| A Caçadora de Relíquias | Infantil | HTTP 401 |
| Nickelodeon Clássico | Infantil | Timeout (servidor não respondeu em 5s) |
| Pokémon | Infantil | HTTP 401 |
| Loading TV Cultura Pop & Animes - São Paulo (SP) | Infantil | Timeout (servidor não respondeu em 5s) |
| Fox Kids | Infantil | Timeout (servidor não respondeu em 5s) |
| Jetsons Tv | Infantil | Timeout (servidor não respondeu em 5s) |
| Nickelodeon | Infantil | Timeout (servidor não respondeu em 5s) |
| Xtrema Terror | Infantil | Timeout (servidor não respondeu em 5s) |
| AS Tartarugas Ninja | Infantil | Timeout (servidor não respondeu em 5s) |
| Avatar: A lenda de Aang | Infantil | Timeout (servidor não respondeu em 5s) |
| Bob Esponja Calca Quadrada | Infantil | Timeout (servidor não respondeu em 5s) |
| Box Kids TV | Infantil | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Naruto Brazil | Infantil | Timeout (servidor não respondeu em 5s) |
| Nick Jr. Club | Infantil | Timeout (servidor não respondeu em 5s) |
| Nickelodeon Teen | Infantil | Timeout de leitura do stream |
| O Reino Infantil | Infantil | Timeout (servidor não respondeu em 5s) |
| Oggy e as Baratas Tontas | Infantil | Timeout (servidor não respondeu em 5s) |
| One Piece | Infantil | Timeout (servidor não respondeu em 5s) |
| Os Smurfs | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Anime Acao | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Anime | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Junior | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kids | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kids Club | Infantil | Timeout (servidor não respondeu em 5s) |
| Tokusato | Infantil | Timeout (servidor não respondeu em 5s) |
| Turma da Monica | Infantil | Timeout (servidor não respondeu em 5s) |
| Kids Movie Club | Infantil | Timeout (servidor não respondeu em 5s) |
| Nickelodeon Classico | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Desenhos Classicos | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Anime Movies | Infantil | Timeout (servidor não respondeu em 5s) |
| Euronews Português | Noticiário | Timeout (servidor não respondeu em 5s) |
| CBS News 24/7 | Noticiário | Timeout (servidor não respondeu em 5s) |
| Times Brasil - CNBC | Noticiário | Timeout (servidor não respondeu em 5s) |
| Barça 24H | Noticiário | Timeout (servidor não respondeu em 5s) |
| CNN Brasil (Digital Leve) | Noticiário | Duplicado/Copiado (mesmo stream de 'CNN Brasil') |
| Record News Samsung TV Plus | Noticiário | Duplicado/Copiado (mesmo stream de 'Record Juara - Juara (MT)') |
| Record - Mato Grosso (MT) | Noticiário | Duplicado/Copiado (mesmo stream de 'TV Vila Real - Nacional (BR)') |
| Jovem Pan News | Noticiário | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Reuters TV | Noticiário | Duplicado/Copiado (mesmo stream de 'Reuters') |
| Pluto TV Filmes de Luta | Esporte | Timeout (servidor não respondeu em 5s) |
| Dramma - Rakuten TV | Esporte | Timeout (servidor não respondeu em 5s) |
| ESPN 6 - Transmissões Exclusivas & Campeonatos | Esporte | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| FOX Sports - Futebol, NFL & Automobilismo | Esporte | Timeout (servidor não respondeu em 5s) |
| DAZN 3 Esportes - Boxe Internacional & Futebol Europeu | Esporte | HTTP 404 |
| FIFA+ Brasil ( ) - Acervo da Copa do Mundo & Futebol | Esporte | HTTP 403 |
| Red Bull TV Esportes - Esportes Radicais, Rally, Skate & Surfe | Esporte | Sub-playlist HLS quebrada (HTTP 404) |
| PFL MMA | Esporte | Timeout (servidor não respondeu em 5s) |
| SFT Combat | Esporte | Timeout (servidor não respondeu em 5s) |
| Cine Premiere | Esporte | Timeout (servidor não respondeu em 5s) |
| SportyNet | Esporte | Timeout (servidor não respondeu em 5s) |
| UFC | Esporte | Timeout (servidor não respondeu em 5s) |
| NFL Channel | Esporte | Timeout (servidor não respondeu em 5s) |
| FUEL TV Brasil | Esporte | Sub-playlist HLS quebrada (HTTP 403) |
| Band Sports | Esporte | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Ge TV (SamsungTV) - São Paulo (SP) | Esporte | Duplicado/Copiado (mesmo stream de 'Ge TV - Nacional (BR)') |
| Pluto TV Esportes | Esporte | Timeout (servidor não respondeu em 5s) |
| FUEL TV | Esporte | Sub-playlist HLS quebrada (HTTP 403) |
| Motorvision Tv | Esporte | Timeout (servidor não respondeu em 5s) |
| viju+ Premiere | Esporte | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| 00s Replay | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Comedia | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Comedia Romantica | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Filmes Ação | Filmes | Timeout (servidor não respondeu em 5s) |
| 312 Kino (406p) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Comédia | Filmes | Timeout (servidor não respondeu em 5s) |
| 48 Hours CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Terror | Filmes | Timeout (servidor não respondeu em 5s) |
| Sky Cinema Action | Filmes | HTTP 403 |
| 7th Heaven DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Família | Filmes | Timeout (servidor não respondeu em 5s) |
| A Era Do Gelo 1 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Investigação | Filmes | Timeout (servidor não respondeu em 5s) |
| A Era Do Gelo 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| A Era Do Gelo 3 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| A Era Do Gelo 4 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| A Era Do Gelo 5 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| A Fúria de Vajra | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| A Múmia 2017 | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| A Noiva de Chucky 1998 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Ficção Científica | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Clássicos | Filmes | Timeout (servidor não respondeu em 5s) |
| A Profecia 3 O Conflito Final | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Cine Inspiração | Filmes | Timeout (servidor não respondeu em 5s) |
| A Transfiguração | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Action Movie Channel (SUB) | Filmes | Timeout (servidor não respondeu em 5s) |
| Alem da Morte | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Cine Comédia Romântica | Filmes | Timeout (servidor não respondeu em 5s) |
| Amityville O Despertar | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Runtime | Filmes | Timeout (servidor não respondeu em 5s) |
| Assassino Profissional | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Avatar (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Sci-Fi | Filmes | Timeout (servidor não respondeu em 5s) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T1E1 (T1E1) | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E1 (T2E1) | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Awkward (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Ação | Filmes | Timeout (servidor não respondeu em 5s) |
| BET | Filmes | Timeout (servidor não respondeu em 5s) |
| BET Cinema | Filmes | Timeout (servidor não respondeu em 5s) |
| BET Comedy Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| BET NO | Filmes | Timeout (servidor não respondeu em 5s) |
| BET Visionaries | Filmes | Timeout (servidor não respondeu em 5s) |
| Clube do Terror | Filmes | Timeout (servidor não respondeu em 5s) |
| Battlestar Galactica | Filmes | Timeout (servidor não respondeu em 5s) |
| Beethoven e o Tesouro Secreto | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Bollywood | Filmes | HTTP 404 |
| Bonanza | Filmes | Timeout (servidor não respondeu em 5s) |
| Bonanza CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Brinquedo Assassino 1988 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Séries Drama | Filmes | Timeout (servidor não respondeu em 5s) |
| Brinquedo Assassino 2 1990 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Brinquedo Assassino 3 1991 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Britain's Next Top Model | Filmes | Timeout (servidor não respondeu em 5s) |
| Sony One Shark Tank Brasil | Filmes | Timeout (servidor não respondeu em 5s) |
| Bull NO | Filmes | Timeout (servidor não respondeu em 5s) |
| CSI: Crime Scene Investigation | Filmes | Timeout (servidor não respondeu em 5s) |
| CSI: Miami LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| CSI: NY | Filmes | Timeout (servidor não respondeu em 5s) |
| Caipira | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| The Walking Dead by AMC | Filmes | Timeout (servidor não respondeu em 5s) |
| Carol | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Space Today TV / Brasil (HTTPS Nuvem) | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine 666 by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Action by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Investigacao | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Adrenalina | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Amor | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Catastrophe by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Horreur by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Romântico | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Cine Romance by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Sci-Fi by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Terror LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| Jornada nas Estrelas - A Nova Geração | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Thrillers by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Western by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| CINE CATÁSTROFE | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Cine d'Asie by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| AdoroCinema | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine+ | Filmes | Timeout (servidor não respondeu em 5s) |
| CineLife | Filmes | Timeout (servidor não respondeu em 5s) |
| TV DIFUSÃO | Filmes | Duplicado/Copiado (mesmo stream de 'TV Difusão - Nacional (BR)') |
| Cinemax 2 Central Europe | Filmes | Timeout (servidor não respondeu em 5s) |
| Cinemax Central Europe | Filmes | Timeout (servidor não respondeu em 5s) |
| MovieSphere by Lionsgate | Filmes | Timeout (servidor não respondeu em 5s) |
| Adrenalina Pura TV Brazil | Filmes | Timeout de leitura do stream |
| Pluto TV Cine Trapalhões | Filmes | Timeout (servidor não respondeu em 5s) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E2 (T2E2) | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Cines Verdi TV (ES) - Espírito Santo (ES) | Filmes | Timeout (servidor não respondeu em 5s) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E3 (T2E3) | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Cinquenta Tons Mais Escuros | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E4 (T2E4) | Filmes | Timeout (servidor não respondeu em 5s) |
| Cinquenta Tons de Cinza | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E5 (T2E5) | Filmes | Timeout (servidor não respondeu em 5s) |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E6 (T2E6) | Filmes | Timeout (servidor não respondeu em 5s) |
| City Eden KinoArt | Filmes | HTTP 404 |
| Avatar: The Last Airbender - Avatar: The Last Airbender (Dublado PT-BR) T2E7 (T2E7) | Filmes | Timeout (servidor não respondeu em 5s) |
| City Eden KinoDrama | Filmes | HTTP 404 |
| City Eden KinoFantastika | Filmes | HTTP 404 |
| Pluto TV Romance de Natal | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Terror | Filmes | Timeout (servidor não respondeu em 5s) |
| City Eden KinoKomediya | Filmes | HTTP 404 |
| Filmes Suspense | Filmes | Timeout (servidor não respondeu em 5s) |
| Classique TV | Filmes | Duplicado/Copiado (mesmo stream de 'Classique TV Filmes Clássicos') |
| Colors Cineplex Bollywood | Filmes | Erro de conexão (RemoteDisconnected) |
| Pluto TV Bang Bang | Filmes | Timeout (servidor não respondeu em 5s) |
| Comedy Central South Park LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Crime | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Drama | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Familia | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Inspiracao | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Romance | Filmes | Timeout (servidor não respondeu em 5s) |
| Dallas Cowboys Cheerleaders DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Sucessos | Filmes | Timeout (servidor não respondeu em 5s) |
| Dating Naked UK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Ficcao Cientifica | Filmes | Timeout (servidor não respondeu em 5s) |
| Dating Naked UK DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Filmes Acao | Filmes | Timeout (servidor não respondeu em 5s) |
| Dating Naked UK NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Filmes Aventura | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Filmes Nacionais | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Netmovies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Terror Trash | Filmes | Timeout (servidor não respondeu em 5s) |
| Runtime TV Brasil (HTTPS) | Filmes | Timeout (servidor não respondeu em 5s) |
| Doc Martin | Filmes | Timeout (servidor não respondeu em 5s) |
| Dom kino | Filmes | HTTP 503 |
| Dorama | Filmes | Timeout (servidor não respondeu em 5s) |
| Doutor Estranho 2017 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Emoji 2017 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Enfurecidos | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Enrolados Para Sempre | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Entre A Vingança e o Perdão | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Evrokino | Filmes | HTTP 404 |
| Extraordinário | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| FilmUA Live | Filmes | HTTP 404 |
| Fox Life | Filmes | HTTP 403 |
| Free Tv Terror | Filmes | Resposta vazia (0 bytes) |
| Ghost Dimension | Filmes | Timeout de leitura do stream |
| +MaisUm Filmes & Séries | Filmes | Timeout (servidor não respondeu em 5s) |
| Girlfriends Films | Filmes | Timeout (servidor não respondeu em 5s) |
| Gold Star | Filmes | Timeout (servidor não respondeu em 5s) |
| Goldmines Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Grand Cinema | Filmes | Timeout (servidor não respondeu em 5s) |
| Guardiões da Galáxia 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Jornada nas Estrelas: A Nova Geracao | Filmes | Timeout (servidor não respondeu em 5s) |
| Jornada nas Estrelas: Deep Space Nine | Filmes | Timeout (servidor não respondeu em 5s) |
| Gunsmoke | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series Acao | Filmes | Timeout (servidor não respondeu em 5s) |
| Harry Potter 1 e a Pedra Filosofal | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Harry Potter 2 e a Câmara Secreta | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Series Drama | Filmes | Timeout (servidor não respondeu em 5s) |
| Harry Potter 3 e o Prisioneiro de Azkaban | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Harry Potter 4 e o Cálice de Fogo | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Series Sci-Fi | Filmes | Timeout (servidor não respondeu em 5s) |
| Harry Potter 5 e a Ordem da Fênix | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Harry Potter 7 Relíquias da Morte: Parte 1 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Harry Potter 7 Relíquias da Morte: Parte 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 01 Renascido do Inferno | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 02 Renascido das Trevas | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 03 Inferno na Terra | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 04 Herança Maldita | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 05 Inferno | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 06 Caçador do Inferno | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 07 O Retorno dos Mortos | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 08 O Mundo do Inferno | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Hellraiser 09 Revelações | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Horrorfy | Filmes | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| House of Lies | Filmes | Timeout (servidor não respondeu em 5s) |
| House of Lies DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Illusion+ | Filmes | HTTP 404 |
| Inazuma Eleven | Filmes | Timeout (servidor não respondeu em 5s) |
| India Talkies | Filmes | Timeout (servidor não respondeu em 5s) |
| Investiga | Filmes | Timeout (servidor não respondeu em 5s) |
| Investiga US | Filmes | Timeout (servidor não respondeu em 5s) |
| JAG | Filmes | Timeout (servidor não respondeu em 5s) |
| Jersey Shore | Filmes | Timeout (servidor não respondeu em 5s) |
| Jogo da Morte | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Kairali We | Filmes | Timeout (servidor não respondeu em 5s) |
| Keanu: Cadê Meu Gato?! | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| KinoHit | Filmes | HTTP 403 |
| Kinopokaz | Filmes | HTTP 403 |
| Kinosemja | Filmes | HTTP 403 |
| Kinouzhas | Filmes | HTTP 403 |
| Matlock CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Medium (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Merry Christmas from Viafree | Filmes | Timeout (servidor não respondeu em 5s) |
| Merry Christmas from Viafree DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Merry Christmas from Viafree NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Meta Film TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Meu Malvado Favorito 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Meu Malvado Favorito 3 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Meu Monstro de Estimação | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Mission Impossible | Filmes | Timeout (servidor não respondeu em 5s) |
| Misterios sin resolver | Filmes | Timeout (servidor não respondeu em 5s) |
| Moana: Um Mar de Aventuras | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| More TV Crime | Filmes | Timeout (servidor não respondeu em 5s) |
| Morte Súbita 2007 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| MovieSphere CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Muzhskoe kino | Filmes | HTTP 403 |
| My Cinema Europe | Filmes | Timeout (servidor não respondeu em 5s) |
| MyTime Movie Network | Filmes | Duplicado/Copiado (mesmo stream de 'MyTime Movie Network Brasil') |
| AMC Brasil | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Nash Kinopokaz | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Nashe | Filmes | HTTP 403 |
| Next | Filmes | Timeout (servidor não respondeu em 5s) |
| Gospel Movie TV | Filmes | Timeout (servidor não respondeu em 5s) |
| NonStop Kung Fu | Filmes | Timeout (servidor não respondeu em 5s) |
| NonStop Kung Fu DK | Filmes | Timeout (servidor não respondeu em 5s) |
| NonStop Kung Fu NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Numb3rs | Filmes | Timeout (servidor não respondeu em 5s) |
| O Bar 2017 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Clã | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Conde de Monte Cristo 1975 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Conde de Monte Cristo 2002 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Destino de Júpiter | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| O Doador de Memórias | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Filho Intruso | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Filho de Chucky 2004 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Franco-Atirador | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Lado Bom da Vida | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O Sétimo Filho | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| O TOURO FERDINANDO | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Sony One Classics | Filmes | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| O que eu fiz para merecer isso | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| O Último Boy Scout | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV Cine Classicos | Filmes | Timeout (servidor não respondeu em 5s) |
| Oddball e os Pinguins | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Os Guardiões 2014 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Os Olhos de Júlia | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pacto Secreto | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Paramount+ Picks | Filmes | Timeout (servidor não respondeu em 5s) |
| Peles 2017 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Planeta de Cine (ES) - Espírito Santo (ES) | Filmes | Timeout (servidor não respondeu em 5s) |
| Planeta dos Macacos: A Guerra | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Pluto TV A La Mexicana | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Action Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Adventure | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Adventure CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Alberto Sordi | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Aventura | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Bud & Terence (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Catastrofes | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Christmas tutto l'anno | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Accion | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Comedia (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Comedia LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Crimen | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Drama LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Estelar | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Familia LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| rumba TV cine | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Pluto TV Cine Inspirador | Filmes | Timeout (servidor não respondeu em 5s) |
| Xtra TV (Rep. Dominicana) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Romantico | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Suspenso | Filmes | Timeout (servidor não respondeu em 5s) |
| Todo Cine | Filmes | HTTP 404 |
| Pluto TV Cine de autor | Filmes | Timeout de leitura do stream |
| Pluto TV Cinema Italiano | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cinema Orientale | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Comedias Romanticas | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Comedies Cultes | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Comedy Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Imagen Universal (Rep. Dominicana) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Crime Drama | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Crime Drama CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Crime GB | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cult Films (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Danske klassikere | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Drama Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Dramas Coreanos | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Estrellas de Accion | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Family Movie Club | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Fantasy & Horror | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Film (Germany) | Filmes | Timeout de leitura do stream |
| Pluto TV Film Azione | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Film Commedia | Filmes | Timeout de leitura do stream |
| Pluto TV Film Romantici | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Film Storici | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Film Thriller | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Franchise Favorites | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Haialarm | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Harlequin | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Harlequin DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Harlequin NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Horror CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Icons | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Invasion Alien | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV John Wayne | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV John Wayne DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV John Wayne NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Komedi | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Komedie | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kult Comedies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kultfilme | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kultfilmer | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Kultfilmer NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Legami Letali | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Movies GB | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Notti di Passione | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Nuestro Cine | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Overnaturlig | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Paranormal (Germany) FR | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Paranormal (Germany) GB | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Psycho | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Reaction | Filmes | Timeout de leitura do stream |
| Pluto TV Romantik | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Romantik DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Romantikk | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Sci-Fi (Germany) - Espírito Santo (ES) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Sci-Fi | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Sci-Fi CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Sci-Fi LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Sci-fi Series | Filmes | Timeout de leitura do stream |
| Pluto TV Serie | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Serie Sci-Fi | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series Fantastiques | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series Sci-Fi (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series criminales | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series de Comedia | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series de Otros Continentes | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series de Sci-Fi | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Star Trek (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Thrillers (Germany) GB | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Toto | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Trending Now | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV True Crime (Germany) | Filmes | Timeout de leitura do stream |
| Pluto TV Western | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Western - Espírito Santo (ES) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Western IT | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Westerns (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Westerns CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Wild West | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Wild West DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Wild West NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Wipeout | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Zombies | Filmes | Timeout (servidor não respondeu em 5s) |
| Policia Federal: A Lei é Para Todos | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Prazeres Mortais | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Public Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pânico na Escola | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Quarentena | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Quarentena 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| REDEHTV | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Rawhide | Filmes | Timeout (servidor não respondeu em 5s) |
| Rawhide CA | Filmes | Timeout (servidor não respondeu em 5s) |
| Rejeitados pelo Diabo | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Resident Evil 6 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Rodnoe Kino | Filmes | HTTP 403 |
| Rotana Drama | Filmes | HTTP 403 |
| Boreal (Internacional) | Filmes | Timeout (servidor não respondeu em 5s) |
| Russkiy Bestseller | Filmes | HTTP 403 |
| Choppertown | Filmes | Timeout (servidor não respondeu em 5s) |
| Russkiy Detektiv | Filmes | HTTP 403 |
| HauntTV | Filmes | Sub-playlist HLS quebrada (HTTP 403) |
| MCI Television | Filmes | Timeout (servidor não respondeu em 5s) |
| MovieSphere AU | Filmes | Sub-playlist HLS quebrada (HTTP 403) |
| Rotana Cinema KSA | Filmes | Timeout (servidor não respondeu em 5s) |
| Dom kino Premium | Filmes | HTTP 403 |
| DUST | Filmes | Timeout (servidor não respondeu em 5s) |
| Ebony TV by Lionsgate | Filmes | HTTP 404 |
| Johnny Carson TV | Filmes | HTTP 404 |
| MAXTV Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Mir Seriala | Filmes | HTTP 404 |
| MST3K | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Drama Movies UK | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Family Movies | Filmes | HTTP 404 |
| Sky Cinema Uno | Filmes | HTTP 403 |
| Sony Max 2 | Filmes | Timeout de leitura do stream |
| START Air | Filmes | HTTP 404 |
| The Movie Club | Filmes | Timeout (servidor não respondeu em 5s) |
| viju TV1000 russkoe | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| SL 2 | Filmes | Timeout (servidor não respondeu em 5s) |
| SONY ONE SHARK TANK | Filmes | Timeout (servidor não respondeu em 5s) |
| Samba | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Selma | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| SensaCine TV x Pluto | Filmes | Timeout (servidor não respondeu em 5s) |
| Shemaroo Josh | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Soneri Cinema | Filmes | Timeout (servidor não respondeu em 5s) |
| Sony One Emoções | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek Movies DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek Movies NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek US | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek: Deep Space Nine | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek: The Next Generation (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek: The Next Generation | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek: The Original Series (Germany) | Filmes | HTTP 404 |
| Star Trek: Voyager (Germany) IT | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Trek: Voyager | Filmes | Timeout (servidor não respondeu em 5s) |
| Star Utsav Movies | Filmes | Erro de conexão (RemoteDisconnected) |
| Star Wars Os Últimos Jedi | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| TV 21 International | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| TV Land Drama | Filmes | Timeout (servidor não respondeu em 5s) |
| TV Series | Filmes | Duplicado/Copiado (mesmo stream de 'TV Séries 24h Brasil') |
| TV1000 | Filmes | HTTP 403 |
| TVS Drive In Movie | Filmes | Timeout (servidor não respondeu em 5s) |
| Tentáculos 1998 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| The Archive / EUA 6 | Filmes | Sub-playlist HLS quebrada (HTTP 404) |
| The Challenge | Filmes | Timeout (servidor não respondeu em 5s) |
| The Challenge CA | Filmes | Timeout (servidor não respondeu em 5s) |
| The L Word DK | Filmes | Timeout (servidor não respondeu em 5s) |
| The L Word NO | Filmes | Timeout (servidor não respondeu em 5s) |
| The New Detectives (Germany) | Filmes | Timeout (servidor não respondeu em 5s) |
| The New Detectives | Filmes | Timeout (servidor não respondeu em 5s) |
| The New Detectives LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| The Rifleman | Filmes | Timeout (servidor não respondeu em 5s) |
| The Twilight Zone | Filmes | Timeout (servidor não respondeu em 5s) |
| The Twilight Zone DK | Filmes | Timeout (servidor não respondeu em 5s) |
| The Twilight Zone NO | Filmes | Timeout (servidor não respondeu em 5s) |
| The Wild Wild West | Filmes | Timeout (servidor não respondeu em 5s) |
| Three's Company | Filmes | Timeout (servidor não respondeu em 5s) |
| Tocados pelo Fogo | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Tout le monde deteste Chris | Filmes | Timeout (servidor não respondeu em 5s) |
| Trolls | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Trolls Vamos Festejar | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| True Crime by Pluto TV | Filmes | Timeout (servidor não respondeu em 5s) |
| Um Tio Quase Perfeito 2017 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Unga Mammor NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Unsolved Mysteries UK | Filmes | Timeout (servidor não respondeu em 5s) |
| Velozes e Furiosos 1 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 3 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 4 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 5 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 6 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 7 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Velozes e Furiosos 8 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Viafree Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Viafree Movies DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Viafree Movies NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Vingança ao anoitecer | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Wedo Movies | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Wildfire | Filmes | Timeout (servidor não respondeu em 5s) |
| Wildfire DK | Filmes | Timeout (servidor não respondeu em 5s) |
| Wildfire NO | Filmes | Timeout (servidor não respondeu em 5s) |
| Zoolander 2 | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Zumbilândia | Filmes | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| IPTV Brasil FILMES | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| iCarly LatAm | Filmes | Timeout (servidor não respondeu em 5s) |
| iFilm 2 | Filmes | Timeout (servidor não respondeu em 5s) |
| iFilm English | Filmes | Timeout (servidor não respondeu em 5s) |
| viju TV1000 | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| viju TV1000 action | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Classic Cinema - Portugal (PT) | Filmes | Timeout (servidor não respondeu em 5s) |
| Classic Movie Westerns - Portugal (PT) | Filmes | Timeout (servidor não respondeu em 5s) |
| Classic Movies Channel - Portugal (PT) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto Classic Movie Westerns - Portugal (PT) | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV 90's Classics | Filmes | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cine Clasico | Filmes | Timeout de leitura do stream |
| Space Today TV | Filmes | Timeout (servidor não respondeu em 5s) |
| ALMA GOSPEL | Música | HTTP 404 |
| Colors Cineplex Superhits | Música | Erro de conexão (RemoteDisconnected) |
| DJ Hits | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Electro Rock | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Hits | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DMF | Música | Timeout (servidor não respondeu em 5s) |
| Deluxe Lounge | Música | Timeout (servidor não respondeu em 5s) |
| Djing Animation | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Djing Underground | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Finest TV | Música | Timeout (servidor não respondeu em 5s) |
| Free Tv Hits | Música | Resposta vazia (0 bytes) |
| Hollywire | Música | Timeout (servidor não respondeu em 5s) |
| Lausitzwelle | Música | Timeout (servidor não respondeu em 5s) |
| MTV Dating CA | Música | Timeout (servidor não respondeu em 5s) |
| MTV Jovens e Mães | Música | Timeout (servidor não respondeu em 5s) |
| Mix Curitiba | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Qui Radio Londra Tv | Música | Timeout (servidor não respondeu em 5s) |
| Radio Colonna Tv Ⓨ | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Radio Iglesias TV | Música | HTTP 404 |
| Radio Italia Cina TV | Música | HTTP 404 |
| Radio Radiosa Tv | Música | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Radio TV Serie A | Música | Timeout (servidor não respondeu em 5s) |
| Recuerdos Retro Radio TV ✪ - CL | Música | Timeout (servidor não respondeu em 5s) |
| Rede Gospel | Música | Sub-playlist HLS quebrada (HTTP 404) |
| Rock Antenne | Música | Timeout (servidor não respondeu em 5s) |
| MTV Classic | Música | Timeout (servidor não respondeu em 5s) |
| South Park Rockin' Out | Música | Timeout (servidor não respondeu em 5s) |
| South Park Rockin' Out DK | Música | Timeout (servidor não respondeu em 5s) |
| South Park Rockin' Out NO | Música | Timeout (servidor não respondeu em 5s) |
| Super! Pop | Música | Timeout (servidor não respondeu em 5s) |
| TV Cidade | Música | Timeout (servidor não respondeu em 5s) |
| TecnoRadio | Música | Stream de áudio truncado |
| TeleRadioStereo Ⓣ | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Vevo 80s | Música | Timeout (servidor não respondeu em 5s) |
| Vintage Radio Tv | Música | Timeout (servidor não respondeu em 5s) |
| MTV Ink Master | Música | Timeout (servidor não respondeu em 5s) |
| Xite - Alemanha | Música | Sub-playlist HLS quebrada (HTTP 403) |
| alankar CANAIS ESPANHOIS | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| Curta no Face: fb.com/canalalankar | Música | HTTP 400 |
| Cine Retro by Pluto TV | Música | Timeout (servidor não respondeu em 5s) |
| Djing Classic | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| MUSICA:Urban 106.1 (Argentina) | Música | Sub-playlist HLS quebrada (HTTP 404) |
| Stingray Cityscapes | Música | Timeout (servidor não respondeu em 5s) |
| Rotana Music | Música | Timeout (servidor não respondeu em 5s) |
| Stingray Hits Brasileiros | Música | Timeout (servidor não respondeu em 5s) |
| SOLMUSICA | Música | Timeout (servidor não respondeu em 5s) |
| Sing Street Musica e Sonho | Música | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Telecupole Music | Música | Timeout de leitura do stream |
| RADIOTV:Radio Futuro Tv | Música | HTTP 404 |
| MTV Are you the One? | Música | Timeout (servidor não respondeu em 5s) |
| MTV Biggest Pop | Música | Timeout (servidor não respondeu em 5s) |
| MTV Catfish | Música | Timeout (servidor não respondeu em 5s) |
| MTV Com o Ex | Música | Timeout (servidor não respondeu em 5s) |
| MTV Dating | Música | Timeout (servidor não respondeu em 5s) |
| MTV Drag | Música | Timeout (servidor não respondeu em 5s) |
| MTV Jovens e Maes | Música | Timeout (servidor não respondeu em 5s) |
| MTV Pluto TV | Música | Timeout (servidor não respondeu em 5s) |
| MTV Reality | Música | Timeout (servidor não respondeu em 5s) |
| MTV Rocks | Música | Timeout (servidor não respondeu em 5s) |
| MTV Shore | Música | Timeout (servidor não respondeu em 5s) |
| Pluto TV Shows por Stingray | Música | Timeout (servidor não respondeu em 5s) |
| MTV Classic - Portugal (PT) | Música | Timeout (servidor não respondeu em 5s) |
| Gospel Music TV - Portugal (PT) | Música | Timeout (servidor não respondeu em 5s) |
| Pluto TV Retro Action Movies | Música | Timeout (servidor não respondeu em 5s) |
| RDS Social TV | Música | Duplicado/Copiado (mesmo stream de 'RDS Social TV - Nacional (BR)') |
| Virgin Radio TV Ⓖ | Música | Timeout (servidor não respondeu em 5s) |
| WDR 1 Live | Música | Duplicado/Copiado (mesmo stream de 'WDR Fernsehen - Nacional (BR)') |
| Mubeat | Música | Duplicado/Copiado (mesmo stream de 'Mubeat / música coreana 2') |
| XITE Nuevo Latino | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| XITE Siempre Latino | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ROCK FM - Nacional (BR) | Rádio | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TikTok Radio Brasil - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Radio Iglesias Sardegna - Nacional (BR) | Rádio | HTTP 404 |
| Rádio Sinai Web Gospel - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Sou Mais 101 FM - Nacional (BR) | Rádio | HTTP 403 |
| Rádio VTV Venezuela - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Portugal Radio Top 80 - Portugal (PT) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Disney 91.3 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| 89 A Rádio Rock 89.1 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Alpha FM 101.7 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Alvorada FM 94.9 BH - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Band FM 96.1 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| BandNews FM 96.9 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| CBN FM 90.5 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Energia 97 FM - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Kiss FM 92.5 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Melodia FM 97.5 - Rio de Janeiro (RJ) | Rádio | Timeout (servidor não respondeu em 5s) |
| NovaBrasil FM 89.7 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio 93 FM - Rio de Janeiro (RJ) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Mix FM 106.3 - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Saudade FM 99.7 Santos - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Radio Sines - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Radio ZETA - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Discovery Turbo | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Pluto TV Series Comedia | Variedades | Timeout (servidor não respondeu em 5s) |
| Animal Planet | Variedades | HTTP 403 |
| Pluto TV Retrô | Variedades | Timeout (servidor não respondeu em 5s) |
| Comedy Central Pluto TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Comedy Central South Park | Variedades | Timeout (servidor não respondeu em 5s) |
| FailArmy Brazil | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV História | Variedades | Timeout (servidor não respondeu em 5s) |
| PortaTV | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Colecao Cartman | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Colecao Kenny | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Colecao Kyle | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Colecao Stan | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Star Trek | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Mistérios | Variedades | Timeout (servidor não respondeu em 5s) |
| Tastemade Food | Variedades | Timeout (servidor não respondeu em 5s) |
| O Encantador de Cães | Variedades | Timeout (servidor não respondeu em 5s) |
| Pronto-socorro: Histórias De Emergência | Variedades | Timeout (servidor não respondeu em 5s) |
| O Homem que veio do Céu | Variedades | Timeout (servidor não respondeu em 5s) |
| Os Arquivos do FBI | Variedades | Timeout (servidor não respondeu em 5s) |
| Assombrações | Variedades | Timeout (servidor não respondeu em 5s) |
| Mistérios sem Solução | Variedades | Timeout (servidor não respondeu em 5s) |
| A Feiticeira | Variedades | Timeout (servidor não respondeu em 5s) |
| Os Padrinhos Mágicos | Variedades | Timeout (servidor não respondeu em 5s) |
| Detetives Médicos | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Criminais | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Negócio Fechado | Variedades | Timeout (servidor não respondeu em 5s) |
| Rookie Blue | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Comédia | Variedades | Timeout (servidor não respondeu em 5s) |
| A Aventureira | Variedades | Timeout (servidor não respondeu em 5s) |
| Caçadores de Óvnis | Variedades | Timeout (servidor não respondeu em 5s) |
| Acumuladores Obsessivos | Variedades | Timeout (servidor não respondeu em 5s) |
| Estado Paranormal | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleção Kenny | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleção Stan | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleção Cartman | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleção Kyle | Variedades | Timeout (servidor não respondeu em 5s) |
| Salon Line | Variedades | Timeout (servidor não respondeu em 5s) |
| Z Nation | Variedades | Timeout (servidor não respondeu em 5s) |
| Hey Arnold! | Variedades | Timeout (servidor não respondeu em 5s) |
| Homeful | Variedades | Timeout (servidor não respondeu em 5s) |
| Popeye | Variedades | Timeout (servidor não respondeu em 5s) |
| Pegadinhas - Just for Laughs | Variedades | Timeout (servidor não respondeu em 5s) |
| Charmed: Jovens Bruxas | Variedades | Timeout (servidor não respondeu em 5s) |
| Detetives Medicos | Variedades | Timeout (servidor não respondeu em 5s) |
| O Encantador de Caes | Variedades | Timeout (servidor não respondeu em 5s) |
| MasterChef Brasil Profissionais | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Aliens | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Animais | Variedades | Timeout (servidor não respondeu em 5s) |
| NatureTime | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Natureza | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Negocio Fechado | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Policial | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Turbo | Variedades | Timeout (servidor não respondeu em 5s) |
| Smithsonian Channel Pluto TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Tastemade Viagem | Variedades | Timeout (servidor não respondeu em 5s) |
| Tastemade Casa | Variedades | Timeout (servidor não respondeu em 5s) |
| Tempero de Fim de Ano | Variedades | Timeout (servidor não respondeu em 5s) |
| Inspetor Bugiganga | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Novelescas | Variedades | Timeout (servidor não respondeu em 5s) |
| Caras TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Séries Família | Variedades | Timeout (servidor não respondeu em 5s) |
| Grachi | Variedades | Timeout (servidor não respondeu em 5s) |
| Mr. Bean | Variedades | Duplicado/Copiado (mesmo stream de 'Mr. Bean - Nacional (BR)') |
| Sobrevivi | Variedades | Timeout (servidor não respondeu em 5s) |
| Topa ou Não Topa EUA | Variedades | Timeout (servidor não respondeu em 5s) |
| Blue Bloods | Variedades | Timeout (servidor não respondeu em 5s) |
| Novelíssima | Variedades | Timeout (servidor não respondeu em 5s) |
| O Rei do Bairro | Variedades | Timeout (servidor não respondeu em 5s) |
| Amor de Aluguel by Noverama TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Espírito de Natal | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Natal em Família | Variedades | Timeout (servidor não respondeu em 5s) |
| The Nanny | Variedades | Timeout (servidor não respondeu em 5s) |
| IJUÍ PLAY | Variedades | Timeout (servidor não respondeu em 5s) |
| CSI: Miami | Variedades | Timeout (servidor não respondeu em 5s) |
| Diff'rent Strokes Arnold | Variedades | Timeout (servidor não respondeu em 5s) |
| iCarly | Variedades | Timeout (servidor não respondeu em 5s) |
| Jornada nas Estrelas: Voyager | Variedades | Timeout (servidor não respondeu em 5s) |
| Kenan & Kel | Variedades | Timeout (servidor não respondeu em 5s) |
| MacGyver | Variedades | Timeout (servidor não respondeu em 5s) |
| NCIS | Variedades | Timeout (servidor não respondeu em 5s) |
| Numbers | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Novelas | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series Criminais | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Series Novelescas | Variedades | Timeout (servidor não respondeu em 5s) |
| Star Trek | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Historia | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Vida Real | Variedades | Timeout (servidor não respondeu em 5s) |
| Pronto-socorro: Historias De Emergencia | Variedades | Timeout de leitura do stream |
| Mais MasterChef Brasil | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Cozinha | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV KFOOD | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Viagens | Variedades | Timeout (servidor não respondeu em 5s) |
| Tastemade Brasil | Variedades | Timeout (servidor não respondeu em 5s) |
| Tastemade Viagens | Variedades | Timeout (servidor não respondeu em 5s) |
| Travel Box Brazil | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| SIC Replay Séries - Portugal (PT) | Variedades | HTTP 404 |
| TVI Ficcao | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| SIC Alta Definição - Portugal (PT) | Variedades | HTTP 404 |
| The Red Green Channel - Samsung | Variedades | Timeout (servidor não respondeu em 5s) |
| Deal or No Deal | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Fear Factor | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Unsolved Mysteries | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| At Home with Family Handyman | Variedades | Timeout (servidor não respondeu em 5s) |
| CNBC-e | Variedades | Timeout (servidor não respondeu em 5s) |
| Cold Case Files | Variedades | HTTP 404 |
| Dog the Bounty Hunter | Variedades | HTTP 404 |
| The Chat Show Channel | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| Todo Novelas | Variedades | Timeout (servidor não respondeu em 5s) |
| True Crime Network WCVB-TV | Variedades | HTTP 404 |
| like Gecko) Chrome/149.0.0.0 Safari/537.3 | Variedades | Timeout (servidor não respondeu em 5s) |
| GLOBO - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| FUTURA - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SBT - São Paulo (SP) | Canal Aberto | HTTP 400 |
| TV das Artes - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT - Piauí (PI) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT - Paraíba (PB) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SBT - Rio Grande do Sul (RS) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT - TV Difusora (MA) - Maranhão (MA) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT CARUARU - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Mackenzie - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record - TV Gazeta (MT) - São Paulo (SP) | Canal Aberto | Erro de conexão (RemoteDisconnected) |
| UniTV Porto Alegre - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| BAND - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| GAME SHOW TV - R&Uacute;SSIA - Nacional (BR) | Canal Aberto | HTTP 404 |
| BAND PARÁ - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| BAND VIA MORENA - Nacional (BR) | Canal Aberto | HTTP 404 |
| Rede Premium TV - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Digital Birigui (640p) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| REDETV - Rio Grande do Norte (RN) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Empire - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| REDE TV - Paraná (PR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Paraense - Nacional (BR) | Canal Aberto | HTTP 404 |
| REDETV ARAPUAN - João Pessoa (PB) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| RECORD - São Paulo (SP) | Canal Aberto | Erro de conexão (RemoteDisconnected) |
| RECORD (opção 02) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Cultura Para - Nacional (BR) | Canal Aberto | HTTP 403 |
| TV VITORIA RECORD - Espírito Santo (ES) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| RECORD (PB) - Paraíba (PB) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| RCTV Brasil - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record - Rio Grande do Sul (RS) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV CORREIO - Paraíba (PB) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record Belem - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| REDE FAMÍLIA - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record Brasilia - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record Goias - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record Itapoan - Nacional (BR) | Canal Aberto | HTTP 404 |
| Record Rio - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Record Sao Paulo - Nacional (BR) | Canal Aberto | HTTP 404 |
| 360 TV - Turquia - Nacional (BR) | Canal Aberto | HTTP 404 |
| Rede CNT Salvador - Salvador (BA) | Canal Aberto | Resposta vazia (0 bytes) |
| REDE PETROPOLES - Nacional (BR) | Canal Aberto | HTTP 404 |
| Rede Metropole - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SBT Cuiaba (818p) - Cuiabá (MT) | Canal Aberto | HTTP 403 |
| TV ESCOLA - Nacional (BR) | Canal Aberto | HTTP 301 |
| TV 3 Curitiba - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Adorar - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Birigui (640p) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV FUTURA - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV Carioca - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Destak - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Diario Macapa - Nacional (BR) | Canal Aberto | HTTP 403 |
| TV CULTURA PA - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Difusora Leste - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Encontro das Aguas - Nacional (BR) | Canal Aberto | HTTP 403 |
| TV CULTURA - ITARARÉ PB - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Futuro - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV DIARIO - Nacional (BR) | Canal Aberto | HTTP 301 |
| TV Gazin - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Grao Para - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV SOM ZOOM - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV DIARIO DO SERTÃO - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV Meio - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Sul de Minas - Nacional (BR) | Canal Aberto | HTTP 404 |
| REDE BRASIL - Santa Catarina (SC) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Thathi - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| NGT - TVTC - São Paulo (SP) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Assembleia Ceara - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Assembleia Piaui - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV MEDICINA E SAUDE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Camara 2 - Brasília (DF) | Canal Aberto | HTTP 404 |
| ACESSO DIGITAL IPTV Atualizada 20/03/2018 ás 20:00 - Nacional (BR) | Canal Aberto | HTTP 400 |
| TV Camara Salvador (288p) - Brasília (DF) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Ghost TV (712p) - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| TV APERIPÊ - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV UNIÃO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV URBANA - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| KpopTV Play - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([SSL: TLSV1_ALERT_INTERNAL_ERROR] tlsv1 alert internal error) |
| TV FAAP - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV GUARANY - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Gideoes - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV ESTÚDIO BRASIL - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| WEB TV VIA MORENA - Nacional (BR) | Canal Aberto | HTTP 404 |
| Rede Globo - Nacional (BR) | Canal Aberto | HTTP 403 |
| Rede RC - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT Nova Mutum (818p) - Nova Mutum (MT) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'SBT - Nacional (BR)') |
| SBT Rondonopolis - Nacional (BR) | Canal Aberto | HTTP 403 |
| TV BIRIGUI - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Bahia (1080i) - Nacional (BR) | Canal Aberto | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| TV VOTORANTIM - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Cidade de Petropolis - Petrópolis (RJ) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV RIO NOROESTE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| CANAL TV RIO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Globo Sao Paulo - Nacional (BR) | Canal Aberto | HTTP 403 |
| TV Interlagos - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Liberdade - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Mon - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV Profissao - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV GOÍAIS - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV Ra Tim Bum - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Sol Comunidade - Nacional (BR) | Canal Aberto | HTTP 404 |
| TVE - Mato Grosso do Sul (MS) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV SINDEPRESS - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TVT - Nacional (BR) | Canal Aberto | HTTP 301 |
| TV EVANGELIZAR WEB - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| CANCAO NOVA - Cachoeira Paulista (SP) | Canal Aberto | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| TV FÁTIMA - Nacional (BR) | Canal Aberto | HTTP 404 |
| VEM E VÊ TV 1 - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| VEM E VÊ TV 2 - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| VEM E VÊ TV 3 - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV NOVO TEMPO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| GLOBO INTER TV CABUGI - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| GLOBO BRASILIA - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| REDE SUPER - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| WEB TV LEÃO DE JUDÁ - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV ALVORADA ESPIRITA - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal 2 NexTV Rafaela - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| 12 SBT - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal Futura - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Canal Futura (Grupo Globo Fibra) - Nacional (BR)') |
| TV ONLINE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Cultura Fast - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Cultura Pará - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| ESTRELA TV GAMES - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| ESTRELLA TV USA - Internacional | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| VISIT-X TV (ON) - Nacional (BR) | Canal Aberto | HTTP 404 |
| WEB TV SÃO CAETANO - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| WEB TV SEMEAR - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| WEB TV UAI - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| WEB TV MINAS - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Lokal-TV Uddevalla / Fyrbodal-TV Ⓨ - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| WEB TV ASSUNÇÃO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| WEB TV ESPAÇO JORGE GUEDES - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV WEB PARANÁ - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV YORUBÁ - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV ZOOM - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Zoom') |
| TV WEB BAHIA - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV UNIÃO NATAL - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV UNICESUMAR - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV VERDADE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV UFG - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV TUBÁ - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV TAMBAÚ - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV SOL - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV SINDEEPRES - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV REGIONAL - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV RIO PRETO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV SAN - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV SERRA DOURADA - Goiânia (GO) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV PRODUTO - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV RBC - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| TV RBC SALVADOR - Salvador (BA) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV ONLINE NOSSA CIDADE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV O POVO - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV NOVA ESPERANÇA - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV NOVA NORDESTE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV NOVO CAMINHO - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MANÁ 1 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV MANTIQUEIRA - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MASTER - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MEDICINA E SAÚDE - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MEIO NORTE - Teresina (PI) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MICA - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV MISSÃO - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV MUNDIAL - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Nova 24 TV Ⓨ - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| Nuova Tv 1 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| O Dia TV (450p) - Teresina (PI) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'O Dia TV - Teresina (PI)') |
| Power TV Turquía - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| RE TV (Latv) - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| Regio TV Bodensee - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Regio TV Stuttgart - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Sophia TV Francais - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV A Critica - Manaus (AM) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV A Crítica - Manaus (AM)') |
| TV Aldeia - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Aldeia Acre - Rio Branco (AC)') |
| TV Alianca Catarinense - Santa Catarina (SC) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Aliança Catarinense - Santa Catarina (SC)') |
| TV Alternativa (410p) - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Alternativa Brasil - Nacional (BR)') |
| TV Cancao Nova - Cachoeira Paulista (SP) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Canção Nova - Cachoeira Paulista (SP)') |
| TV Clube - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Clube') |
| TV Cultura Brasil - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Cultura Pará - São Paulo (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Difusao - Internacional | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Fronteira (480i) - Presidente Prudente (SP) | Canal Aberto | HTTP 404 |
| TV Guara - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Justica - Brasília (DF) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Justiça - Brasília (DF)') |
| TV Mais Marica - Maricá (RJ) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Mais Maricá - Maricá (RJ)') |
| TV Padre Cicero - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Padre Cícero - Nacional (BR)') |
| TV Pantanal - Mato Grosso do Sul (MS) | Canal Aberto | HTTP 404 |
| TV Zimbo - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TVCOM Maceio - Maceió (AL) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TVCOM Maceió Alagoas - Maceió (AL)') |
| TVL (TV Libera) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Tv Prato - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| ems TV Lingen - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| FrightFlix / Galxy TV 2 - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'FrightFlix / Galxy TV 2') |
| FrightFlix / Galxy TV 3 - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'FrightFlix / Galxy TV 3') |
| More TV Crime - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| NBX TV PIPOCA - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'NBX TV PIPOCA') |
| Radio TV Serie A - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TOP MIX TV 04 - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TOP MIX TV 04') |
| TV 21 - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV 21') |
| TV 21 International - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| TV CNU - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV CNU') |
| TV MZ - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV MZ') |
| TV Series - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Séries 24h Brasil') |
| Tv Explosãofm - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Tv Explosãofm') |
| Tv ktv brasil - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Tv ktv brasil') |
| Vinh Long TV 3 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Xtra TV (Rep. Dominicana) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| tv cidade brasil - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'tv cidade brasil') |
| Popular TV Cantabria - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Popular TV Cantabria') |
| R.S.C. Tv (Radio Studio Centrale) - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'R.S.C. Tv (Radio Studio Centrale)') |
| Radio Colonna Tv Ⓨ - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| Radio Monte Kronio Tv (R.M.K.) - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Radio Monte Kronio Tv (R.M.K.)') |
| Radio Montecarlo TV Ⓖ - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Cidade - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Tv Mix Belém 100.9 FM - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Tv Mix Belém 100.9 FM') |
| Virgin Radio TV Ⓖ - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| NEA TV - Grécia - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV A Folha - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| TV Natal - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Ondas Play - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Ondas Play') |
| TV Sim Cachoeiro - Nacional (BR) | Canal Aberto | HTTP 404 |
| TV Sim Sao Mateus - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Sim São Mateus') |
| SBT - Goiás (GO) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| San Marino RTV IT - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Camara - Brasília (DF) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Câmara Brasil - Brasília (DF)') |
| Ebony TV by Lionsgate - Nacional (BR) | Canal Aberto | HTTP 404 |
| Radio TV Neuquén - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Brusque - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Brusque') |
| Band - TV Modelo - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'Band - Nacional (BR)') |
| Band TV RBA TV - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'RBATV - Nacional (BR)') |
| Canal 5 TV Chepes - Nacional (BR) | Canal Aberto | HTTP 404 |
| Free Tv Accion - Nacional (BR) | Canal Aberto | Resposta vazia (0 bytes) |
| Free Tv Familia - Nacional (BR) | Canal Aberto | Resposta vazia (0 bytes) |
| Onda TV (Peru) - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Peer TV South Tyrol - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Norte Chiclayo - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Petropolis - Petrópolis (RJ) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Petrópolis - Petrópolis (RJ)') |
| TVE Bahia - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TVE - Porto Alegre (RS)') |
| TV Peruanisima - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| KTV 1 - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| KTV 2* - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| KTV Al Majlis - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| KTV Plus - Nacional (BR) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| Lacco Ameno Tv 2 - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Parana Turismo - Curitiba (PR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV PARANÁ - Nacional (BR)') |
| TV Publica Fueguina - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| WTV Nicaragua - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Record - Santa Catarina (SC) | Canal Aberto | Retornou página HTML de erro/bloqueio em vez de mídia |
| Rede CNT Rio de Janeiro - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| AKC TV Dogs EN - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| SBT - interior de - São Paulo (SP) | Canal Aberto | HTTP 404 |
| Sophia TV Espanol - Nacional (BR) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV Curuca - São Paulo (SP) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Curuçá Brasil - São Paulo (SP)') |
| Verbena TV España - Nacional (BR) | Canal Aberto | HTTP 404 |
| Canção Nova Portugal - Cachoeira Paulista (SP) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| Free Tv Clasico - Nacional (BR) | Canal Aberto | Resposta vazia (0 bytes) |
| SIC TV - Portugal (PT) | Canal Aberto | Timeout (servidor não respondeu em 5s) |
| TV INES - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 301) |
| TV Ingolstadt - Nacional (BR) | Canal Aberto | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Cosmos TV (Formosa / Argentina) - Nacional (BR) | Canal Aberto | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| TV Maná Argentina - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| NASA TV Espaço - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| NASA TV Media - Nacional (BR) | Canal Aberto | Sub-playlist HLS quebrada (HTTP 404) |
| TV Mana Brasil - Nacional (BR) | Canal Aberto | Duplicado/Copiado (mesmo stream de 'TV Maná Brasil - Nacional (BR)') |
| Cartoon Network Latin America Brazil | Infantil | HTTP 403 |
| Pica Pau | Infantil | Timeout (servidor não respondeu em 5s) |
| BabyFirst Brazil | Infantil | HTTP 404 |
| Discovery Kids Latin America Brazil | Infantil | HTTP 403 |
| Gloob Web | Infantil | HTTP 404 |
| SBT Kids | Infantil | HTTP 504 |
| Corrida Maluca | Infantil | Timeout (servidor não respondeu em 5s) |
| Scooby doo | Infantil | Timeout (servidor não respondeu em 5s) |
| DISNEY JR | Infantil | Retornou página HTML de erro/bloqueio em vez de mídia |
| NICK_JR | Infantil | Timeout (servidor não respondeu em 5s) |
| (CANAIS DE DESENHOS) | Infantil | Falha de rede/DNS (no host given) |
| NICK | Infantil | Timeout (servidor não respondeu em 5s) |
| CARTOON NETWORK | Infantil | Timeout (servidor não respondeu em 5s) |
| ANIME TV | Infantil | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ANIME TV (2) | Infantil | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| GLOOB | Infantil | Timeout (servidor não respondeu em 5s) |
| DESENHOS | Infantil | HTTP 404 |
| DISNEY CHANNEL | Infantil | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| NICKTOONS | Infantil | HTTP 404 |
| (DESENHOS E SERIES 24 HORAS) | Infantil | Falha de rede/DNS (no host given) |
| Naruto Germany | Infantil | Timeout (servidor não respondeu em 5s) |
| Kids | Infantil | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| One Piece CA | Infantil | Timeout (servidor não respondeu em 5s) |
| One Piece FR | Infantil | Timeout (servidor não respondeu em 5s) |
| One Piece LatAm | Infantil | Timeout (servidor não respondeu em 5s) |
| Anime x HIDIVE | Infantil | Timeout (servidor não respondeu em 5s) |
| Cartoon Network CEE | Infantil | Timeout (servidor não respondeu em 5s) |
| INFANTILES:AnimeXtv | Infantil | Retornou página HTML de erro/bloqueio em vez de mídia |
| Nickelodeon Pluto TV | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Anime CA | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Anime LatAm | Infantil | Timeout (servidor não respondeu em 5s) |
| Pluto TV Retro Toons | Infantil | Timeout de leitura do stream |
| Pluto TV Retro Toons GB | Infantil | Timeout (servidor não respondeu em 5s) |
| Toon Googles 29 | Infantil | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Dragon Ball GT | Infantil | Timeout (servidor não respondeu em 5s) |
| Baby Shark | Infantil | Timeout (servidor não respondeu em 5s) |
| Naruto en espanol | Infantil | Timeout (servidor não respondeu em 5s) |
| One Piece Spain | Infantil | Timeout (servidor não respondeu em 5s) |
| NickOnline Spongebob | Infantil | Duplicado/Copiado (mesmo stream de 'NickOnline Bob Esponja 24h') |
| Dragon Ball Classico | Infantil | Timeout (servidor não respondeu em 5s) |
| Cartoon Network Latin America North Atlantic | Infantil | Timeout (servidor não respondeu em 5s) |
| Cartoon Network Latin America South Atlantic | Infantil | HTTP 404 |
| Cartoonito Latin America | Infantil | Timeout (servidor não respondeu em 5s) |
| Disney Jr. Latin America | Infantil | Timeout de leitura do stream |
| Disney Jr. Latin America North | Infantil | HTTP 404 |
| DW Deutsch | Noticiário | Duplicado/Copiado (mesmo stream de 'DW Brasil Notícias') |
| BAND NEWS | Noticiário | Timeout (servidor não respondeu em 5s) |
| 24h Canarias | Noticiário | HTTP 500 |
| Canais Filmes 24HRS | Noticiário | HTTP 403 |
| BH NEWS | Noticiário | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| 19 SBT - TV Jornal Caruaru (PE) - Pernambuco (PE) | Noticiário | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| 18 SBT - TV Jornal (PE) - Pernambuco (PE) | Noticiário | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| DW 2 | Noticiário | HTTP 400 |
| DW 4 | Noticiário | HTTP 400 |
| (NOTICIAS E VARIEDADES) | Noticiário | Falha de rede/DNS (no host given) |
| EURONEWS PT | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| EURONEWS - Espírito Santo (ES) | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| CBS NEWS (KODI) | Noticiário | HTTP 404 |
| FOX NEWS | Noticiário | HTTP 400 |
| FOX 23 NEWS | Noticiário | HTTP 400 |
| France 24 (FR) | Noticiário | Sub-playlist HLS quebrada (HTTP 400) |
| FOX 30 NEWS | Noticiário | HTTP 400 |
| FOX NEWS 23 | Noticiário | HTTP 400 |
| FOX NEWS 30 | Noticiário | HTTP 400 |
| FRANCE 24 | Noticiário | HTTP 400 |
| RAI NEWS | Noticiário | HTTP 400 |
| ABC News | Noticiário | HTTP 400 |
| EURONEWS PORTUGAL - Portugal (PT) | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| EURONEWS GERMANY | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| KIRO 7 NEWS | Noticiário | HTTP 400 |
| WPXI NEWS | Noticiário | HTTP 400 |
| WSOC 9 NEWS | Noticiário | HTTP 400 |
| WFTV 9 NEWS | Noticiário | HTTP 400 |
| WGN 9 NEWS | Noticiário | HTTP 404 |
| ABC News (AU) Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Africanews Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Estrella News | Noticiário | Timeout (servidor não respondeu em 5s) |
| Estrella TV NEWS | Noticiário | Sub-playlist HLS quebrada (HTTP 403) |
| Euronews France | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Euronews Italian Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Euronews România Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| France 24 1 | Noticiário | Sub-playlist HLS quebrada (HTTP 400) |
| France 24 2 | Noticiário | Sub-playlist HLS quebrada (HTTP 400) |
| LaC News 24 | Noticiário | Timeout (servidor não respondeu em 5s) |
| Sharqiya News | Noticiário | Timeout (servidor não respondeu em 5s) |
| Sky News Extra 2 | Noticiário | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TVC News Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| WBZ 4 News (Boston) | Noticiário | Timeout de leitura do stream |
| Zerouno Tv News | Noticiário | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Ariana News | Noticiário | HTTP 404 |
| CNN Headlines | Noticiário | Timeout (servidor não respondeu em 5s) |
| Euronews Itália | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Global News | Noticiário | Timeout (servidor não respondeu em 5s) |
| Los Angeles - CBS News (New!) | Noticiário | Sub-playlist HLS quebrada (HTTP 404) |
| Euronews Espanhol | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Euronews em Português Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| RTP 3 / Portugal / link 2 - Portugal (PT) | Noticiário | Sub-playlist HLS inválida ou sem segmentos ativos |
| TVideoNews | Noticiário | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Euronews (Live - Español) | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Euronews Español | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| France 24 Español Ⓨ | Noticiário | Retornou página HTML de erro/bloqueio em vez de mídia |
| Al Jazeera Mubasher | Noticiário | Timeout (servidor não respondeu em 5s) |
| Bloomberg Europe EN | Noticiário | Duplicado/Copiado (mesmo stream de 'Bloomberg TV') |
| Bloomberg USA EN | Noticiário | Duplicado/Copiado (mesmo stream de 'Bloomberg') |
| Al Jazeera العربية | Noticiário | Timeout (servidor não respondeu em 5s) |
| DW Alemania DE | Noticiário | Sub-playlist HLS quebrada (HTTP 404) |
| KION 46 NEWS | Noticiário | Timeout (servidor não respondeu em 5s) |
| Red Bull TV Live Sports | Esporte | Sub-playlist HLS quebrada (HTTP 404) |
| CazeTV | Esporte | Duplicado/Copiado (mesmo stream de 'CazéTV - Futebol ao Vivo, Copa & Campeonatos') |
| N Sports | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SporTV 3 | Esporte | HTTP 403 |
| TVMatic Fight | Esporte | Timeout (servidor não respondeu em 5s) |
| Premiere 2 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Premiere 3 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Premiere 4 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| (CANAIS DE ESPORTES) | Esporte | Falha de rede/DNS (no host given) |
| COMBATE | Esporte | Duplicado/Copiado (mesmo stream de 'Combate - UFC, MMA, Boxe & Lutas Marciais') |
| ESPORTE INTERATIVO | Esporte | HTTP 404 |
| EI MAX | Esporte | Timeout (servidor não respondeu em 5s) |
| FOX SPORTS | Esporte | Timeout (servidor não respondeu em 5s) |
| FOX SPORTS 2 | Esporte | HTTP 404 |
| ESPORTES PARA TODOS | Esporte | Timeout (servidor não respondeu em 5s) |
| TV GUARULHOS | Esporte | Timeout (servidor não respondeu em 5s) |
| TV GUARUJA | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV GERAL | Esporte | Timeout (servidor não respondeu em 5s) |
| SPORTV | Esporte | Timeout (servidor não respondeu em 5s) |
| SPORTV 2 | Esporte | Timeout (servidor não respondeu em 5s) |
| PFC | Esporte | Timeout (servidor não respondeu em 5s) |
| ESPN BRASIL | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ESPN | Esporte | Duplicado/Copiado (mesmo stream de 'ESPN Brasil - Futebol Internacional, Premier League & Linha de Passe') |
| ALL SPORTS TV | Esporte | Timeout (servidor não respondeu em 5s) |
| ALL TV | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| (ESPORTES INTERNACIONAIS) | Esporte | Falha de rede/DNS (no host given) |
| HORSE BRASIL | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SPORT 1 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SPORT 2 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| NBA | Esporte | Timeout (servidor não respondeu em 5s) |
| MOTOR SPORTS | Esporte | Falha de rede/DNS ([Errno 11004] getaddrinfo failed) |
| VERSUS | Esporte | Timeout (servidor não respondeu em 5s) |
| VERSUS (ENG) | Esporte | Timeout (servidor não respondeu em 5s) |
| REAL MADRID TV | Esporte | HTTP 403 |
| ABU DABI SPORT 1 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ABU DABI SPORT 2 | Esporte | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SPORTS USA | Esporte | Timeout (servidor não respondeu em 5s) |
| DXTV SPORTS | Esporte | HTTP 404 |
| Motori Tv | Esporte | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| FIFA+ United States | Esporte | Timeout (servidor não respondeu em 5s) |
| Surf Now TV - Samsung EUA | Esporte | Timeout (servidor não respondeu em 5s) |
| Horse and Country - Austrália | Esporte | Timeout (servidor não respondeu em 5s) |
| Horse and Country - Reino Unido | Esporte | Timeout (servidor não respondeu em 5s) |
| ESPN5 HD³ | Esporte | Duplicado/Copiado (mesmo stream de 'ESPN 5 - Esportes Globais & Variedades') |
| Canal Showsport | Esporte | Timeout (servidor não respondeu em 5s) |
| ESPN 2 | Esporte | Duplicado/Copiado (mesmo stream de 'ESPN 2 - Esportes Americanos, Tênis & Futebol') |
| ESPN 3 | Esporte | Duplicado/Copiado (mesmo stream de 'ESPN 3 - Basquete NBA, Motores & Notícias') |
| ESPN 6 | Esporte | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| French: BEIN SPORT 2 FR | Esporte | Timeout de leitura do stream |
| KSA Sports 1 | Esporte | Retornou página HTML de erro/bloqueio em vez de mídia |
| KSA Sports 2 | Esporte | Retornou página HTML de erro/bloqueio em vez de mídia |
| KSA Sports 3 | Esporte | Retornou página HTML de erro/bloqueio em vez de mídia |
| KTV Sport Kuwait | Esporte | Retornou página HTML de erro/bloqueio em vez de mídia |
| More Than Sports TV | Esporte | Timeout (servidor não respondeu em 5s) |
| Rai Sport Ⓖ | Esporte | Timeout (servidor não respondeu em 5s) |
| TRACE SPORT IN | Esporte | Timeout (servidor não respondeu em 5s) |
| USA FOX Sports | Esporte | Timeout (servidor não respondeu em 5s) |
| World of Freesports | Esporte | Timeout (servidor não respondeu em 5s) |
| Eurosport 1 Portugal - Portugal (PT) | Esporte | Timeout (servidor não respondeu em 5s) |
| Eurosport 2 Portugal - Portugal (PT) | Esporte | Timeout (servidor não respondeu em 5s) |
| Red Bull TV Esportes | Esporte | Sub-playlist HLS quebrada (HTTP 404) |
| Red Bull TV - Reino Unido | Esporte | Sub-playlist HLS quebrada (HTTP 404) |
| filmes 1 | Filmes | HTTP 403 |
| Canal Educacao | Filmes | Timeout (servidor não respondeu em 5s) |
| Corrida Mortal | Filmes | HTTP 404 |
| TNT | Filmes | Timeout (servidor não respondeu em 5s) |
| Space | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Filmes 4 | Filmes | HTTP 403 |
| TNT Series | Filmes | Timeout (servidor não respondeu em 5s) |
| TNT Latin America Brazil | Filmes | HTTP 403 |
| TV CINEC | Filmes | Timeout (servidor não respondeu em 5s) |
| CINEMAX | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| FOX | Filmes | Retornou página HTML de erro/bloqueio em vez de mídia |
| Cine Filmes | Filmes | HTTP 403 |
| HISTORY | Filmes | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| (CANAIS DE FILMES E SERIES) | Filmes | Falha de rede/DNS (no host given) |
| AXN | Filmes | Duplicado/Copiado (mesmo stream de 'AXN (Digital Leve)') |
| MEGAPIX | Filmes | Timeout (servidor não respondeu em 5s) |
| TELECINE PIPOCA | Filmes | Timeout (servidor não respondeu em 5s) |
| TELECINE TAUCH | Filmes | Timeout (servidor não respondeu em 5s) |
| HBO 2 | Filmes | Timeout (servidor não respondeu em 5s) |
| PARAMOUNT | Filmes | Timeout (servidor não respondeu em 5s) |
| TVI (01) | Filmes | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TVI (02) | Filmes | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TVI (03) | Filmes | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Sony Channel | Filmes | Duplicado/Copiado (mesmo stream de 'Sony Channel (Digital Leve)') |
| 4ever Cinema | Filmes | HTTP 403 |
| 4ever Drama | Filmes | HTTP 403 |
| 50 Cent Action | Filmes | Timeout (servidor não respondeu em 5s) |
| ABN Bible Movies Channel | Filmes | Timeout (servidor não respondeu em 5s) |
| AXN Asia Taiwan | Filmes | Timeout (servidor não respondeu em 5s) |
| Az Cinema | Filmes | HTTP 404 |
| Cinemax Asia Taiwan | Filmes | Timeout (servidor não respondeu em 5s) |
| HBO Asia | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| HBO Asia Taiwan | Filmes | Timeout (servidor não respondeu em 5s) |
| Malhação Fast "TCL" | Filmes | Duplicado/Copiado (mesmo stream de 'Malhação Fast') |
| Mega Cine TV | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Mei Ah Movie Channel | Filmes | Timeout (servidor não respondeu em 5s) |
| Moviedome | Filmes | Timeout de leitura do stream |
| ON Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| Pro Cinema | Filmes | HTTP 400 |
| Rakuten TV Action Movies | Filmes | HTTP 404 |
| Rakuten TV Comedy Movies | Filmes | HTTP 404 |
| Rakuten TV Comedy Movies Germany | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Comedy Movies Italy | Filmes | HTTP 404 |
| Rakuten TV Comedy Movies UK | Filmes | HTTP 404 |
| Rakuten TV Drama Movies | Filmes | HTTP 404 |
| Rakuten TV Drama Movies Germany | Filmes | HTTP 404 |
| Rakuten TV Family Movies Germany | Filmes | HTTP 404 |
| Rakuten TV Family Movies Italy | Filmes | HTTP 404 |
| Rakuten TV Family Movies UK | Filmes | HTTP 404 |
| Rakuten TV Top Movies Italy | Filmes | Timeout (servidor não respondeu em 5s) |
| like Gecko) Chrome/130.0.0.0 Safari/537.36" group-title="Movies / Movies",Enter-Film | Filmes | HTTP 403 |
| like Gecko) Chrome/130.0.0.0 Safari/537.36" group-title="Movies / Movies",Kino 2 | Filmes | HTTP 403 |
| like Gecko) Chrome/149.0.0.0 Safari/537.3" group-title="Movies / Movies",TV1000 | Filmes | Timeout (servidor não respondeu em 5s) |
| like Gecko) Chrome/149.0.0.0 Safari/537.36" group-title="Movies / Movies",Dorama | Filmes | HTTP 403 |
| Cine Friki | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Romantico | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Gravitas Movies | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Movie Punjab | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Action Movies Germany | Filmes | HTTP 404 |
| Rakuten TV Action Movies UK | Filmes | HTTP 404 |
| Rakuten TV Drama Movies Italy | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Top Movies | Filmes | Timeout (servidor não respondeu em 5s) |
| The Movie Club +2 | Filmes | Timeout (servidor não respondeu em 5s) |
| Rakuten TV Action Movies Italy | Filmes | HTTP 404 |
| Sony Wah | Filmes | Timeout (servidor não respondeu em 5s) |
| Zee Cinema APAC | Filmes | Sub-playlist HLS quebrada (HTTP 404) |
| Allo Cine | Filmes | Timeout (servidor não respondeu em 5s) |
| Cine Western (Spain) | Filmes | Timeout (servidor não respondeu em 5s) |
| MovieSphere UK | Filmes | Timeout (servidor não respondeu em 5s) |
| like Gecko) Chrome/152.0.0.0 Safari/537.36" group-title="Movies / Movies",Cine+ | Filmes | Duplicado/Copiado (mesmo stream de 'like Gecko) Chrome/152.0.0.0 Safari/537.36') |
| AMC Latin America Brazil | Filmes | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| AXN Latin America | Filmes | Timeout (servidor não respondeu em 5s) |
| Cinemax Latin America | Filmes | Duplicado/Copiado (mesmo stream de 'Cinemax LatAm') |
| Warner Channel Colombia | Filmes | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Pluto TV Karaoke por Stingray | Música | HTTP 404 |
| BBB 18 | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| (CANAIS DE MUSICAS) | Música | Falha de rede/DNS (no host given) |
| HOT MUSIC | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| 1HD MUSIC TELEVISION - Portugal (PT) | Música | Timeout (servidor não respondeu em 5s) |
| MI MUSICAS | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TRENDY MUSIC (COL) - Portugal (PT) | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| M6 MUSIC | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| DJING | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| 1HD MUSIC | Música | Timeout (servidor não respondeu em 5s) |
| TV CLIPES GOSPEL | Música | HTTP 404 |
| DIJING IBIZA | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| DIJING ANIMATION | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV TOP (03) | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| TV TOP (04) | Música | Timeout (servidor não respondeu em 5s) |
| DJing Dancefloor | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing French Touch | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Hedonist | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Karaoke | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Live | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| DJing Summer Vibes | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| TV MUSICAL CATÓLICA | Música | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| (TOP MUSICAS) | Música | Falha de rede/DNS ([WinError 10049] O endereço solicitado não é válido no conte) |
| Sertanejo | Música | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rock Clássico | Música | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Pop Rock | Música | HTTP 400 |
| Rock Brasil | Música | HTTP 403 |
| Jazz | Música | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Música Clássica | Música | HTTP 400 |
| New Rock | Música | HTTP 400 |
| Sertanejo Universitário | Música | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Pop Hits | Música | HTTP 400 |
| MAXTV Retro | Música | Timeout (servidor não respondeu em 5s) |
| TRACE URBANO | Música | Timeout (servidor não respondeu em 5s) |
| DJing Classics | Música | Retornou página HTML de erro/bloqueio em vez de mídia |
| RECORD NEWS - Tocantins (TO) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| RECORD NEWS - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| MULTI TV - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| MTV - Amazonas (AM) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| (RADIOS AM E FM) - Amazonas (AM) | Rádio | Falha de rede/DNS ([WinError 10049] O endereço solicitado não é válido no conte) |
| Jovem Pan FM - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| CBN SP 90.5 FM - Estudio Ao Vivo - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Mix FM - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Rádio Coca Cola FM - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Rádio Mania FM - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Rádio Transamerica FM - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Rádio Truckers FM - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Funk Neurótico - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Rádio Funk Brasil - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio 104 FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Eldorado FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Pampa FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Liberdade FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Continental FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Caiçara FM/AM - Amazonas (AM) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Capão FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Praia FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Grenal FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Tramandaí FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio FM Premium - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Xangri-lá FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Princesa FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Imbé FM - Nacional (BR) | Rádio | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rádio Globo - São Paulo (SP) | Rádio | Timeout (servidor não respondeu em 5s) |
| BH FM - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Joven Pan - Amazonas (AM) | Rádio | Timeout (servidor não respondeu em 5s) |
| Joven Pan FM - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Gaúcha - Nacional (BR) | Rádio | HTTP 404 |
| Rádio Globo - Rio de Janeiro (RJ) | Rádio | Timeout (servidor não respondeu em 5s) |
| Transamérica - Nacional (BR) | Rádio | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Band News FM - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Rádio Bandeirantes - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Band FM - Nacional (BR) | Rádio | Timeout (servidor não respondeu em 5s) |
| Geekdot | Variedades | Duplicado/Copiado (mesmo stream de 'Geekdot Animes & Desenhos') |
| Laboral TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| NASA TV | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| Fora Tedio TV | Variedades | Timeout (servidor não respondeu em 5s) |
| LSN 2 | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TVMatic Comedy | Variedades | Timeout (servidor não respondeu em 5s) |
| Bem Mais TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Jogos Ao Vivo 2 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| History 2 Latin America Brazil | Variedades | Timeout (servidor não respondeu em 5s) |
| Jogos Ao Vivo 3 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Jogos Ao Vivo 5 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Pluto TV Minha Obsessao Favorita | Variedades | Timeout de leitura do stream |
| Santa Cecilia TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Cabo Frio TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Discovery World Brazil | Variedades | HTTP 403 |
| Elemental Channel | Variedades | Timeout (servidor não respondeu em 5s) |
| ElyTV | Variedades | Duplicado/Copiado (mesmo stream de 'ElyTV - Nacional (BR)') |
| Show do Milhao | Variedades | HTTP 504 |
| 1 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 2-3.tv | Variedades | Resposta vazia (0 bytes) |
| 1001 Noites | Variedades | Duplicado/Copiado (mesmo stream de '1001 Noites Novelas') |
| VRT Channel | Variedades | Timeout (servidor não respondeu em 5s) |
| 11 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Auge TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Bem Melhor | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal Libras | Variedades | HTTP 400 |
| Canal Ricos | Variedades | Timeout (servidor não respondeu em 5s) |
| 2 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Canal START | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Lider TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| 28 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| MKK Web TV | Variedades | HTTP 403 |
| 3 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 30 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| 31 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| LIVRE TV | Variedades | Timeout (servidor não respondeu em 5s) |
| 32 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| 4 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 4FUN | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| 5 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Sertao TV | Variedades | Erro de conexão (RemoteDisconnected) |
| TELE 6 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| CJC | Variedades | Timeout (servidor não respondeu em 5s) |
| 6 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 7 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 8 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 9 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| 98 LIVE | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| :O | Variedades | Resposta vazia (0 bytes) |
| TVC-Rio | Variedades | HTTP 404 |
| ADN 40 - MX | Variedades | Timeout (servidor não respondeu em 5s) |
| E-PARANÁ | Variedades | Duplicado/Copiado (mesmo stream de 'TV PARANÁ - Nacional (BR)') |
| ARTV | Variedades | Timeout (servidor não respondeu em 5s) |
| MCM Pop | Variedades | HTTP 403 |
| MCM Top (France) | Variedades | Timeout (servidor não respondeu em 5s) |
| ATUALIZAR | Variedades | Timeout (servidor não respondeu em 5s) |
| AGRO BRASIL | Variedades | Timeout (servidor não respondeu em 5s) |
| AGRO CANAL | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| BR8 TV | Variedades | HTTP 404 |
| AUS TVSN | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| GNT | Variedades | Timeout (servidor não respondeu em 5s) |
| RICOS (ON) | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| AgroBrasil TV | Variedades | Timeout (servidor não respondeu em 5s) |
| CANAL SAUDE | Variedades | HTTP 400 |
| Canal do Criador | Variedades | Falha de rede/DNS ([SSL: TLSV1_ALERT_INTERNAL_ERROR] tlsv1 alert internal error) |
| SHOPTIME | Variedades | HTTP 404 |
| Acento TV | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| G2P TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Series Classic - Portugal (PT) | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal do Inter | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal | Variedades | Timeout (servidor não respondeu em 5s) |
| Al Alam (IR) | Variedades | Duplicado/Copiado (mesmo stream de 'Al Alam (IR) - Nacional (BR)') |
| PUC TV | Variedades | HTTP 404 |
| TBO ANAPOLIS | Variedades | Timeout (servidor não respondeu em 5s) |
| Al Quran Al Kareem TV | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Canal 25 Jundiai | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Play TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Al Saudiya | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| FOZ TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Al Saudiya Alaan | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Alcarria TV | Variedades | Duplicado/Copiado (mesmo stream de 'Alcarria TV - Nacional (BR)') |
| Alert | Variedades | Timeout (servidor não respondeu em 5s) |
| ADONAI TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Aliento Vision | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| Allgau TV | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Altyn Asyr TV | Variedades | Duplicado/Copiado (mesmo stream de 'Altyn Asyr TV - Nacional (BR)') |
| FEB TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Animax Asia Taiwan | Variedades | Timeout (servidor não respondeu em 5s) |
| MIX TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Antena SUR | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TVMatic Crafts | Variedades | Timeout (servidor não respondeu em 5s) |
| TVMatic Facebook | Variedades | Timeout (servidor não respondeu em 5s) |
| TVMatic Funny | Variedades | Timeout (servidor não respondeu em 5s) |
| TVMatic TikTok | Variedades | Timeout (servidor não respondeu em 5s) |
| Astral TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Augsburg TV | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| ALPHA CHANNEL | Variedades | Timeout (servidor não respondeu em 5s) |
| (CANAIS RELIGIOSOS) | Variedades | Falha de rede/DNS (no host given) |
| Azteca Internacional | Variedades | Duplicado/Copiado (mesmo stream de 'Azteca Internacional - Nacional (BR)') |
| BBC World Service | Variedades | Sub-playlist HLS quebrada (HTTP 410) |
| BOM Channel | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| BR Nord | Variedades | Duplicado/Copiado (mesmo stream de 'ARD-alpha') |
| BX1 | Variedades | Duplicado/Copiado (mesmo stream de 'BX1 / Bélgica / 2 - Nacional (BR)') |
| BX1 / Bélgica / 2 | Variedades | Duplicado/Copiado (mesmo stream de 'BX1 / Bélgica / 2 - Nacional (BR)') |
| Blitstv | Variedades | Duplicado/Copiado (mesmo stream de 'Blitstv - Nacional (BR)') |
| BBB 2018 2 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| VEM E VER TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| DISCOVERY CHANNEL (ON) | Variedades | Timeout (servidor não respondeu em 5s) |
| RIT | Variedades | Timeout (servidor não respondeu em 5s) |
| CANAL 45 | Variedades | Duplicado/Copiado (mesmo stream de 'CANAL 45 - Nacional (BR)') |
| IMPD TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| BOA VONTADE TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| CBSN | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| IGREJA ONLINE TV | Variedades | Timeout (servidor não respondeu em 5s) |
| CGTN Documentary English Ⓢ | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| CGtv | Variedades | Duplicado/Copiado (mesmo stream de 'CGtv - Nacional (BR)') |
| CNBC Ⓨ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| CONECTV | Variedades | Duplicado/Copiado (mesmo stream de 'TV Brasil - Nacional (BR)') |
| CWB TV | Variedades | Timeout (servidor não respondeu em 5s) |
| SHALOM WORLD | Variedades | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| CR Television | Variedades | Timeout (servidor não respondeu em 5s) |
| CATHOLIC TV | Variedades | HTTP 404 |
| tvg-logo="https://goo.gl/qkqxYf",EWTN | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| CJC TV | Variedades | Timeout (servidor não respondeu em 5s) |
| CTNi | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| MULTISHOW | Variedades | HTTP 404 |
| CafeTV24 Veneto | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Calabria TV | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Campus TV | Variedades | Timeout (servidor não respondeu em 5s) |
| VIA MIDIA TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| HIT TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal 13 Jujuy TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 2 Gualeguay | Variedades | HTTP 404 |
| TIPO MISIC | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal 3 Formosa | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 3 La Pampa | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TC PIPOCA | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| HEART TV | Variedades | HTTP 404 |
| TC FUN | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| CAPITAL TV | Variedades | HTTP 404 |
| Canal 38 | Variedades | Duplicado/Copiado (mesmo stream de 'Canal 38 - Nacional (BR)') |
| Canal 4 Esquel | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TC PREMIUM | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| RADIO 105 TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal 4 Jujuy | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| Canal 4 Mancha Centro | Variedades | Duplicado/Copiado (mesmo stream de 'Canal 4 Mancha Centro - Nacional (BR)') |
| ELECTROSOUND | Variedades | Timeout (servidor não respondeu em 5s) |
| Pernalonga | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 4 Teleaire | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 5 Del Pueblo | Variedades | Timeout (servidor não respondeu em 5s) |
| O Máskara | Variedades | Timeout (servidor não respondeu em 5s) |
| CITY TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 50 Morteros | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 6 Morelia | Variedades | Duplicado/Copiado (mesmo stream de 'Canal 6 Morelia - Nacional (BR)') |
| Canal 6 Viento Recio | Variedades | HTTP 404 |
| Canal 7 Neuquén | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Canal 8 SJCR | Variedades | Timeout (servidor não respondeu em 5s) |
| CITY RADIO & TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal Los Pitufos TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal Malaga | Variedades | Duplicado/Copiado (mesmo stream de 'Canal Málaga - Nacional (BR)') |
| Canal Málaga | Variedades | Duplicado/Copiado (mesmo stream de 'Canal Málaga - Nacional (BR)') |
| Canal Orbe 21 | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Canal Parlamento | Variedades | Duplicado/Copiado (mesmo stream de 'Canal Parlamento - Nacional (BR)') |
| Canal Provincial San Miguel | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Canal San Roque | Variedades | Duplicado/Copiado (mesmo stream de 'Canal San Roque - Nacional (BR)') |
| Canal Sur 2 Accesible | Variedades | Duplicado/Copiado (mesmo stream de 'Canal Sur 2 Accesible - Nacional (BR)') |
| Canal Terrassa | Variedades | Timeout (servidor não respondeu em 5s) |
| Canale Italia | Variedades | Timeout (servidor não respondeu em 5s) |
| Casa Italia 53 | Variedades | Timeout (servidor não respondeu em 5s) |
| Chroma TV | Variedades | Duplicado/Copiado (mesmo stream de 'Chroma TV - Nacional (BR)') |
| Cin Cin | Variedades | Timeout (servidor não respondeu em 5s) |
| EI MAXX 02 | Variedades | HTTP 404 |
| Cinturao Verde | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Coletiva TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Conecta Mais TV | Variedades | Duplicado/Copiado (mesmo stream de 'Conecta Mais TV - Nacional (BR)') |
| Conexao TV | Variedades | Duplicado/Copiado (mesmo stream de 'Conexao TV - Nacional (BR)') |
| PREMIER | Variedades | Timeout (servidor não respondeu em 5s) |
| Congreso de los Diputados 3 | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| Coreano by CJ ENM | Variedades | Timeout (servidor não respondeu em 5s) |
| Corfu TV | Variedades | Timeout (servidor não respondeu em 5s) |
| FISH PLUS | Variedades | Timeout (servidor não respondeu em 5s) |
| Crunchyroll | Variedades | Timeout (servidor não respondeu em 5s) |
| DEMANDAFRICA | Variedades | Duplicado/Copiado (mesmo stream de 'DEMANDAFRICA - Nacional (BR)') |
| TELPIN 2 ARGENTINA | Variedades | Timeout (servidor não respondeu em 5s) |
| Demais TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Di TV | Variedades | Duplicado/Copiado (mesmo stream de 'Di TV - Nacional (BR)') |
| Disney + 2 | Variedades | Timeout (servidor não respondeu em 5s) |
| (CANAIS DE DOCUMENTARIOS) | Variedades | Falha de rede/DNS (no host given) |
| Distrito TV | Variedades | Duplicado/Copiado (mesmo stream de 'Distrito TV - Nacional (BR)') |
| Dokusat | Variedades | Timeout (servidor não respondeu em 5s) |
| RT DOCUMENTARY CHANNEL | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Duck Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Duck Tv - Nacional (BR)') |
| HISTORY CHANNEL | Variedades | Timeout (servidor não respondeu em 5s) |
| H2 | Variedades | HTTP 404 |
| ENT Life | Variedades | Duplicado/Copiado (mesmo stream de 'ENT Life - Nacional (BR)') |
| ESTRELLA GAME | Variedades | Timeout (servidor não respondeu em 5s) |
| ESTRELLA TV | Variedades | Timeout (servidor não respondeu em 5s) |
| ANIMAL PLANET L!VE | Variedades | Timeout de leitura do stream |
| ETB1 | Variedades | Duplicado/Copiado (mesmo stream de 'ETB1 - Nacional (BR)') |
| ETB2 | Variedades | Duplicado/Copiado (mesmo stream de 'ETB2 - Nacional (BR)') |
| EUTV | Variedades | Duplicado/Copiado (mesmo stream de 'EUTV - Nacional (BR)') |
| 3 ABN | Variedades | HTTP 404 |
| EXTRMA TV | Variedades | Duplicado/Copiado (mesmo stream de 'EXTRMA TV - Nacional (BR)') |
| Eco TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Eden 86 TV | Variedades | Duplicado/Copiado (mesmo stream de 'Radio Number One - Nacional (BR)') |
| Entella Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Entella Tv - Nacional (BR)') |
| Estrella Games | Variedades | Timeout (servidor não respondeu em 5s) |
| HEARTV | Variedades | HTTP 404 |
| Euro Tv | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Expressen TV | Variedades | Duplicado/Copiado (mesmo stream de 'Expressen TV - Nacional (BR)') |
| TVI | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Extreme Makeover Home Edition | Variedades | Timeout (servidor não respondeu em 5s) |
| TVI24 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| FOX NOW | Variedades | Timeout (servidor não respondeu em 5s) |
| FS1 Salzburg | Variedades | Duplicado/Copiado (mesmo stream de 'FS1 Salzburg - Nacional (BR)') |
| Fadaeya Libeya | Variedades | Duplicado/Copiado (mesmo stream de 'Fadaeya Libeya - Nacional (BR)') |
| Fala Litoral | Variedades | Duplicado/Copiado (mesmo stream de 'Fala Litoral - Nacional (BR)') |
| Filstalwelle | Variedades | Timeout (servidor não respondeu em 5s) |
| TVI PT | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Folcloreando TV | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Fortuna TV | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| Franken Fernsehen | Variedades | Timeout (servidor não respondeu em 5s) |
| H2 EUA | Variedades | HTTP 404 |
| GalavisionGalavision N.Y.Galavision Los AngelesEstrella TV | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| CANAL DE LAS ESTRELLAS | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| FORO TV | Variedades | HTTP 404 |
| Giallo | Variedades | Duplicado/Copiado (mesmo stream de 'Giallo - Nacional (BR)') |
| AZTECA TRECE | Variedades | HTTP 400 |
| TV5 MONDE | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ALJAZEERA ENGLISH | Variedades | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| Gigli Tv | Variedades | Timeout (servidor não respondeu em 5s) |
| Giovanni Paolo Tv | Variedades | Timeout (servidor não respondeu em 5s) |
| Globus Television | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| CBS | Variedades | HTTP 404 |
| HSE | Variedades | Duplicado/Copiado (mesmo stream de 'HSE - Nacional (BR)') |
| HSE Extra | Variedades | Duplicado/Copiado (mesmo stream de 'HSE Extra - Nacional (BR)') |
| (CANAIS ADULTO) | Variedades | Falha de rede/DNS (no host given) |
| HSE Trend | Variedades | Duplicado/Copiado (mesmo stream de 'HSE Trend - Nacional (BR)') |
| Hamaika TV | Variedades | Duplicado/Copiado (mesmo stream de 'Hamaika TV - Nacional (BR)') |
| SEX ZONE | Variedades | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| Candy TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| BUTGO | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Holvoet TV | Variedades | Duplicado/Copiado (mesmo stream de 'Holvoet TV - Nacional (BR)') |
| I soliti idioti | Variedades | Timeout (servidor não respondeu em 5s) |
| ASK TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ICTV2 | Variedades | Duplicado/Copiado (mesmo stream de 'ICTV2 - Nacional (BR)') |
| PENTHOUSE ASIA 18+ | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| IHOP | Variedades | Duplicado/Copiado (mesmo stream de 'IHOP - Nacional (BR)') |
| SAKURA PORN TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| ISTV | Variedades | Timeout (servidor não respondeu em 5s) |
| JASMIN TV | Variedades | Timeout (servidor não respondeu em 5s) |
| LIVETING TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Interalmeria TV | Variedades | Duplicado/Copiado (mesmo stream de 'Interalmeria TV - Nacional (BR)') |
| +18 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| SEXY SAT 1 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| JPN NHK World Japan | Variedades | Timeout (servidor não respondeu em 5s) |
| KANALD - Espírito Santo (ES) | Variedades | Timeout (servidor não respondeu em 5s) |
| PENTHOUSE ASIA | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| KOR SBS G1 | Variedades | Duplicado/Copiado (mesmo stream de 'KOR SBS G1 - Nacional (BR)') |
| LIVE TING | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| FUNDORADO TV | Variedades | Timeout de leitura do stream |
| Kayhan TV | Variedades | Timeout (servidor não respondeu em 5s) |
| (WEB TV) | Variedades | Falha de rede/DNS ([WinError 10049] O endereço solicitado não é válido no conte) |
| LAMIL35 TV | Variedades | Duplicado/Copiado (mesmo stream de 'LAMIL35 TV - Nacional (BR)') |
| LAS ESTRELLAS (MX) | Variedades | Duplicado/Copiado (mesmo stream de 'LAS ESTRELLAS (MX) - Nacional (BR)') |
| LOS PITUFOS TV | Variedades | Timeout (servidor não respondeu em 5s) |
| YEEAH! | Variedades | Timeout (servidor não respondeu em 5s) |
| La Grande Italia | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Las Estrellas | Variedades | Duplicado/Copiado (mesmo stream de 'LAS ESTRELLAS (MX) - Nacional (BR)') |
| Las Tortugas Ninja | Variedades | Timeout (servidor não respondeu em 5s) |
| Law & Crime | Variedades | Duplicado/Copiado (mesmo stream de 'Law & Crime - Nacional (BR)') |
| Law & Crime 3 | Variedades | Sub-playlist HLS quebrada (HTTP 400) |
| Loading | Variedades | Timeout (servidor não respondeu em 5s) |
| MAR Arryadia | Variedades | Timeout (servidor não respondeu em 5s) |
| MAR Arryadia 3 | Variedades | Timeout (servidor não respondeu em 5s) |
| MBC Brasil TV | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| UNEC TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| UNITV | Variedades | Timeout (servidor não respondeu em 5s) |
| MEVAM | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| MTA6 Asia | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TWIT | Variedades | HTTP 403 |
| UCB TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| UCS TV | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| MULTIMEDIOS GDL | Variedades | Timeout (servidor não respondeu em 5s) |
| MULTIMEDIOS LAGUNA | Variedades | Timeout (servidor não respondeu em 5s) |
| MULTIMEDIOS MTY | Variedades | Timeout (servidor não respondeu em 5s) |
| Miami TV | Variedades | Duplicado/Copiado (mesmo stream de 'Miami TV - Nacional (BR)') |
| More U - Local Now | Variedades | Duplicado/Copiado (mesmo stream de 'More U - Local Now - Nacional (BR)') |
| Multimedios CDMX Web | Variedades | Timeout (servidor não respondeu em 5s) |
| Multimedios CR | Variedades | Timeout (servidor não respondeu em 5s) |
| Multimedios Guadalajara | Variedades | Timeout (servidor não respondeu em 5s) |
| Multimedios Guadalajara - MX | Variedades | Timeout (servidor não respondeu em 5s) |
| Munchen TV | Variedades | Timeout (servidor não respondeu em 5s) |
| TVN BRASIL | Variedades | HTTP 404 |
| N+ Media / Televisa - México | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| NDR Fernsehen | Variedades | Duplicado/Copiado (mesmo stream de 'NDR Niedersachsen Alemania DE - Nacional (BR)') |
| NOVO CANAL | Variedades | Timeout (servidor não respondeu em 5s) |
| NRWision | Variedades | Timeout (servidor não respondeu em 5s) |
| NW Magazine | Variedades | Duplicado/Copiado (mesmo stream de 'NW Magazine - Nacional (BR)') |
| NW Muzik | Variedades | Duplicado/Copiado (mesmo stream de 'NW Muzik - Nacional (BR)') |
| NW Transnat | Variedades | Duplicado/Copiado (mesmo stream de 'NW Transnat - Nacional (BR)') |
| Neo TV | Variedades | HTTP 404 |
| New K-ID 2 - legenda em inglês | Variedades | Duplicado/Copiado (mesmo stream de 'New K-ID 2 - legenda em inglês - Nacional (BR)') |
| New Orleans TV | Variedades | Duplicado/Copiado (mesmo stream de 'New Orleans TV - Nacional (BR)') |
| Web Brasil Funk | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Nove | Variedades | Duplicado/Copiado (mesmo stream de 'Nove - Nacional (BR)') |
| Novyj Mir | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Now 70s | Variedades | Timeout (servidor não respondeu em 5s) |
| Now 80s | Variedades | Timeout (servidor não respondeu em 5s) |
| Nuvola Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Nuvola Tv - Nacional (BR)') |
| CBN | Variedades | Timeout (servidor não respondeu em 5s) |
| OAN Plus - Roku | Variedades | Duplicado/Copiado (mesmo stream de 'OAN Plus - Roku - Nacional (BR)') |
| OAN Plus - TCL | Variedades | Duplicado/Copiado (mesmo stream de 'OAN Plus - TCL - Nacional (BR)') |
| OK Flensburg | Variedades | Timeout (servidor não respondeu em 5s) |
| Verdes Mares | Variedades | Timeout (servidor não respondeu em 5s) |
| OK Kiel | Variedades | Timeout (servidor não respondeu em 5s) |
| ONCE | Variedades | Manifesto M3U8 vazio (sem segmentos nem variantes) |
| Oberpfalz TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Om Nom Stories | Variedades | Duplicado/Copiado (mesmo stream de 'Om Nom Stories - Nacional (BR)') |
| Omroep Tilburg | Variedades | Timeout (servidor não respondeu em 5s) |
| OnAir Italia | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| MPB | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Bossa Nova | Variedades | HTTP 400 |
| Onda Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Onda Tv - Nacional (BR)') |
| Forró | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Pagode | Variedades | HTTP 400 |
| Anos 2000 | Variedades | HTTP 400 |
| Funk | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Orler Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Orler TV Favaro Veneto - Nacional (BR)') |
| Oromar Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Oromar Tv - Nacional (BR)') |
| Lounge | Variedades | HTTP 400 |
| ROBERTO CARLOS | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Anos 70 | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Anos 80 | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Anos 90 | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Românticas | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Rap Nacional | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Paci Contemporary Channel | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Eletrônica | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Palitra TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Festa | Variedades | HTTP 400 |
| Gospel | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Hip Hop | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Axé | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Brega | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Reggae | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Metal | Variedades | HTTP 400 |
| Trilhas Sonoras | Variedades | HTTP 400 |
| STUDIO DO AMOR | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| Pluto TV Paranormal | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Star Trek: Animation | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Viaggi | Variedades | Timeout (servidor não respondeu em 5s) |
| PowerHD | Variedades | Timeout (servidor não respondeu em 5s) |
| QVC Style | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| QVC Zwei | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| R9 | Variedades | Timeout (servidor não respondeu em 5s) |
| RBK / РБК - Rússia | Variedades | Timeout (servidor não respondeu em 5s) |
| RMC 101 TV | Variedades | Duplicado/Copiado (mesmo stream de 'RMC 101 TV - Nacional (BR)') |
| RTL 102.5 Traffic | Variedades | Timeout (servidor não respondeu em 5s) |
| RTM Manduria | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| RUN TIME ACCION | Variedades | Duplicado/Copiado (mesmo stream de 'RUN TIME ACCION - Nacional (BR)') |
| Real Time | Variedades | Duplicado/Copiado (mesmo stream de 'Real Time - Nacional (BR)') |
| Renegade | Variedades | Timeout (servidor não respondeu em 5s) |
| Reporter TV | Variedades | HTTP 404 |
| Right Now TV | Variedades | Duplicado/Copiado (mesmo stream de 'Right Now TV - Nacional (BR)') |
| Rotana Comedy | Variedades | Timeout (servidor não respondeu em 5s) |
| Rttr | Variedades | Duplicado/Copiado (mesmo stream de 'Rttr - Nacional (BR)') |
| RÚV Islandia | Variedades | Duplicado/Copiado (mesmo stream de 'RÚV Islandia - Nacional (BR)') |
| S4C Ⓖ | Variedades | Timeout (servidor não respondeu em 5s) |
| SAVOIR MEDIA | Variedades | Timeout (servidor não respondeu em 5s) |
| SOU TV | Variedades | Duplicado/Copiado (mesmo stream de 'SOU TV Brasil - Nacional (BR)') |
| SR Fernsehen | Variedades | Duplicado/Copiado (mesmo stream de 'SR Fernsehen - Nacional (BR)') |
| STVR | Variedades | Timeout (servidor não respondeu em 5s) |
| Sachsen Eins | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Sachsen Fernsehen Chemnitz | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Sachsen Fernsehen Dresden | Variedades | Timeout (servidor não respondeu em 5s) |
| Sachsen Fernsehen Leipzig | Variedades | Timeout (servidor não respondeu em 5s) |
| Sanctuary | Variedades | Timeout (servidor não respondeu em 5s) |
| Seenluft24 | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Sender Neu Jerusalem | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Senillosa TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Showtime | Variedades | Timeout (servidor não respondeu em 5s) |
| Showtime West | Variedades | Timeout (servidor não respondeu em 5s) |
| So Yummy! | Variedades | Duplicado/Copiado (mesmo stream de 'So Yummy! - Nacional (BR)') |
| Sophia TV | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park (Germany) IT | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park Armageddon | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park Armageddon DK | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park Armageddon NO | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park En Francais | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Cartman Collection (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Kenny Collection (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Kyle Collection (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Stan Collection (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Welcome to Canada! | Variedades | Timeout (servidor não respondeu em 5s) |
| Storie Criminali | Variedades | Timeout (servidor não respondeu em 5s) |
| T5 Satelital | Variedades | Timeout (servidor não respondeu em 5s) |
| TA3 Ⓢ | Variedades | Resposta vazia (0 bytes) |
| TJC | Variedades | Duplicado/Copiado (mesmo stream de 'TJC - Nacional (BR)') |
| TLT Molise | Variedades | Timeout (servidor não respondeu em 5s) |
| TMA | Variedades | Duplicado/Copiado (mesmo stream de 'TMA - Nacional (BR)') |
| TRM h24 Ⓨ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| TUR TRT 3 | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| TV33 Bolzano | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TV33 Trento | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TV5 Mond | Variedades | Timeout (servidor não respondeu em 5s) |
| TVM Pará | Variedades | Duplicado/Copiado (mesmo stream de 'TVM Pará - Nacional (BR)') |
| TVNBN | Variedades | Duplicado/Copiado (mesmo stream de 'TVNBN - Nacional (BR)') |
| TVP Los Mochis - MX | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| TVR | Variedades | Timeout (servidor não respondeu em 5s) |
| Taurianova Tv | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Tele Tutto 2 | Variedades | Timeout (servidor não respondeu em 5s) |
| TeleElx | Variedades | Timeout (servidor não respondeu em 5s) |
| TeleMantova | Variedades | Duplicado/Copiado (mesmo stream de 'TeleMantova - Nacional (BR)') |
| TeleRomagna | Variedades | Timeout (servidor não respondeu em 5s) |
| TeleRomagna24 | Variedades | Timeout (servidor não respondeu em 5s) |
| Telecentro 2 | Variedades | Timeout (servidor não respondeu em 5s) |
| Telefe Buenos Aires | Variedades | HTTP 403 |
| Teleformula Web | Variedades | Timeout (servidor não respondeu em 5s) |
| Telegela | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Telekanal RAI | Variedades | Timeout (servidor não respondeu em 5s) |
| Telelaser | Variedades | Duplicado/Copiado (mesmo stream de 'Telelaser - Nacional (BR)') |
| Telemax | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Telerama | Variedades | Duplicado/Copiado (mesmo stream de 'TeleRama Lecce') |
| Teleritmo | Variedades | Timeout (servidor não respondeu em 5s) |
| Teleroma 56 Ⓣ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Televallo Trapani | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Televisa Telenovelas - Itália | Variedades | Duplicado/Copiado (mesmo stream de 'TELEVISA') |
| Televisión Canaria Ⓨ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Thikrayat | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Tiguerito Tv | Variedades | Timeout (servidor não respondeu em 5s) |
| Timeline - Reino Unido | Variedades | Duplicado/Copiado (mesmo stream de 'Timeline - Reino Unido - Nacional (BR)') |
| Top Mix TV | Variedades | Duplicado/Copiado (mesmo stream de 'Top Mix TV - Nacional (BR)') |
| UMA TV | Variedades | Timeout (servidor não respondeu em 5s) |
| USA Network | Variedades | Timeout (servidor não respondeu em 5s) |
| USMPTV | Variedades | Duplicado/Copiado (mesmo stream de 'USMPTV - Nacional (BR)') |
| Ufrovision | Variedades | Sub-playlist HLS quebrada (HTTP 401) |
| Ufrovision Temuco | Variedades | Sub-playlist HLS quebrada (HTTP 401) |
| Unitel | Variedades | Timeout (servidor não respondeu em 5s) |
| VOTV | Variedades | Timeout (servidor não respondeu em 5s) |
| Videogame 564 | Variedades | Timeout (servidor não respondeu em 5s) |
| Villa Mantero TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Vouli Tileorasi | Variedades | Timeout (servidor não respondeu em 5s) |
| W24 | Variedades | Timeout (servidor não respondeu em 5s) |
| WDR Fernsehen | Variedades | Duplicado/Copiado (mesmo stream de 'WDR Fernsehen - Nacional (BR)') |
| WEST TV | Variedades | Duplicado/Copiado (mesmo stream de 'WEST TV - Nacional (BR)') |
| War_Zone | Variedades | Duplicado/Copiado (mesmo stream de 'War_Zone - Nacional (BR)') |
| Wicked Tuna | Variedades | Timeout (servidor não respondeu em 5s) |
| YG TV | Variedades | Duplicado/Copiado (mesmo stream de 'YG TV - Nacional (BR)') |
| Yeeaah | Variedades | Duplicado/Copiado (mesmo stream de 'Yeeaah - Nacional (BR)') |
| Zoo Moo - TG | Variedades | Duplicado/Copiado (mesmo stream de 'Zoo Moo - TG - Nacional (BR)') |
| Zoo Moo / TG 2 | Variedades | Duplicado/Copiado (mesmo stream de 'Zoo Moo / TG 2 - Nacional (BR)') |
| Todo Mundo Odeia o Chris | Variedades | Timeout (servidor não respondeu em 5s) |
| hr-fernsehen | Variedades | Duplicado/Copiado (mesmo stream de 'hr-fernsehen - Nacional (BR)') |
| iSTUFF | Variedades | HTTP 403 |
| iptvtools_102 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_109 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_111 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_123 | Variedades | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| iptvtools_132 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| iptvtools_134 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_136 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_139 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_151 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_153 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_155 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_160 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_203 | Variedades | Duplicado/Copiado (mesmo stream de 'RETRO MUSIC - Portugal (PT)') |
| iptvtools_206 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| iptvtools_35 | Variedades | HTTP 404 |
| iptvtools_48 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_67 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_70 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_75 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_83 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_85 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_99 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| labor14 | Variedades | HTTP 403 |
| teltOwkanal | Variedades | Timeout (servidor não respondeu em 5s) |
| Соловьёв Live | Variedades | Timeout (servidor não respondeu em 5s) |
| 🇧🇪 BÉLGICA | Variedades | Duplicado/Copiado (mesmo stream de '🇧🇪 BÉLGICA - Nacional (BR)') |
| 🇮🇶 IRAQUE | Variedades | Timeout (servidor não respondeu em 5s) |
| 🇲🇦 MARROCOS | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| 5 minut tishiny | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| Alankar TV | Variedades | Timeout (servidor não respondeu em 5s) |
| AlternaTV | Variedades | HTTP 404 |
| Amedia Hit | Variedades | HTTP 403 |
| Anger Management Channel | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Are We There Yet? | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Boreal | Variedades | Timeout (servidor não respondeu em 5s) |
| Hit | Variedades | HTTP 403 |
| Horoshee Kino | Variedades | Timeout (servidor não respondeu em 5s) |
| Kino TV | Variedades | HTTP 404 |
| Maah TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Mahua Play | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Manoranjan Grand | Variedades | Timeout (servidor não respondeu em 5s) |
| Mix Hollywood | Variedades | HTTP 404 |
| MultiPremier | Variedades | Timeout de leitura do stream |
| Muzhskoy | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| NH BollyFlix | Variedades | Timeout (servidor não respondeu em 5s) |
| NOST | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Nashe muzhskoe | Variedades | HTTP 403 |
| Nevskiy | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| Ostrosyuzhetnoye | Variedades | HTTP 403 |
| Pluto TV Investigation | Variedades | Timeout (servidor não respondeu em 5s) |
| Premialnoe | Variedades | HTTP 403 |
| Punjabi Shorts | Variedades | Timeout (servidor não respondeu em 5s) |
| Raj Digital Plus | Variedades | Timeout (servidor não respondeu em 5s) |
| Shokiruyushchee | Variedades | HTTP 403 |
| Studio One + | Variedades | Timeout (servidor não respondeu em 5s) |
| TVS Film Noir Network | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Yam Tichoni | Variedades | HTTP 403 |
| viju TV1000 novella | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| viju+ Megahit | Variedades | Falha de rede/DNS ([WinError 10061] Nenhuma conexão pôde ser feita porque a máq) |
| La 100 | Variedades | Timeout (servidor não respondeu em 5s) |
| Avatar | Variedades | Timeout (servidor não respondeu em 5s) |
| Detective Conan | Variedades | Timeout (servidor não respondeu em 5s) |
| Detective Conan France | Variedades | Timeout (servidor não respondeu em 5s) |
| RiC | Variedades | Timeout (servidor não respondeu em 5s) |
| Teenage Mutant Ninja Turtles | Variedades | Timeout (servidor não respondeu em 5s) |
| Channels 24 Ⓨ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| França 24 (Inglês) | Variedades | Sub-playlist HLS quebrada (HTTP 400) |
| Iran International - Irã | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Metro Globe Network | Variedades | Timeout (servidor não respondeu em 5s) |
| VEJA+ TV | Variedades | Timeout (servidor não respondeu em 5s) |
| 29 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| ADN TV+ | Variedades | Timeout (servidor não respondeu em 5s) |
| AZ INTERNACIONAL | Variedades | Timeout (servidor não respondeu em 5s) |
| America's Voice USA EN | Variedades | Timeout (servidor não respondeu em 5s) |
| Atualizada: 2/jul/2018 17:01 | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Ausbiz | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Canal 10 Durango | Variedades | Timeout (servidor não respondeu em 5s) |
| DC Council Channel | Variedades | Duplicado/Copiado (mesmo stream de 'DC Council Channel - Nacional (BR)') |
| District of Columbia Network | Variedades | Duplicado/Copiado (mesmo stream de 'District of Columbia Network - Nacional (BR)') |
| EL DIARIO DE BRIGDGETT 2016 | Variedades | Timeout (servidor não respondeu em 5s) |
| Ge TV | Variedades | Duplicado/Copiado (mesmo stream de 'Ge TV - Nacional (BR)') |
| IGOR LISTA KODI/XBMC/IPTV | Variedades | HTTP 400 |
| Il Testimone | Variedades | Timeout (servidor não respondeu em 5s) |
| L1 Ⓢ | Variedades | Duplicado/Copiado (mesmo stream de 'L1 Ⓢ - Nacional (BR)') |
| La7 | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Lab Tv | Variedades | Duplicado/Copiado (mesmo stream de 'Lab Tv - Nacional (BR)') |
| Le sorelle McLeod | Variedades | Timeout (servidor não respondeu em 5s) |
| Moconomy | Variedades | Duplicado/Copiado (mesmo stream de 'Moconomy - Nacional (BR)') |
| Omroep Flevoland | Variedades | Duplicado/Copiado (mesmo stream de 'Omroep Flevoland Ⓢ - Nacional (BR)') |
| Omroep Gelderland | Variedades | Duplicado/Copiado (mesmo stream de 'Omroep Gelderland - Nacional (BR)') |
| Omroep West | Variedades | Duplicado/Copiado (mesmo stream de 'Omroep West - Nacional (BR)') |
| Platzi TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Pluto TV Adult Animation | Variedades | Timeout (servidor não respondeu em 5s) |
| RTN (Neuquén) | Variedades | Timeout (servidor não respondeu em 5s) |
| Rai 1 | Variedades | Duplicado/Copiado (mesmo stream de 'Rai 1 - Nacional (BR)') |
| Rai 2 | Variedades | Duplicado/Copiado (mesmo stream de 'Rai 2 - Nacional (BR)') |
| Rai 3 | Variedades | Duplicado/Copiado (mesmo stream de 'Rai 3 - Nacional (BR)') |
| Rai Premium | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Rai Storia | Variedades | Duplicado/Copiado (mesmo stream de 'Rai Storia - Nacional (BR)') |
| Receita Fast | Variedades | Duplicado/Copiado (mesmo stream de 'Receita Fast - Nacional (BR)') |
| Reis | Variedades | Duplicado/Copiado (mesmo stream de 'Reis - Nacional (BR)') |
| Ryan and Friends - Austrália | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| South Park (Germany) GB | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Cartman Collection | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleccion Cartman | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleccion Kenny | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleccion Kyle | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Coleccion Stan | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Kenny Collection | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Kyle Collection | Variedades | Timeout (servidor não respondeu em 5s) |
| TGCOM 24 | Variedades | Duplicado/Copiado (mesmo stream de 'TGCOM 24 - Nacional (BR)') |
| WeatherNation USA | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Yahoo! Finance | Variedades | Duplicado/Copiado (mesmo stream de 'Yahoo! Finance - Nacional (BR)') |
| ATUALIZADO 20/10/2017 - 16:28 ALLYSON SOUZA SANTOS | Variedades | Falha de rede/DNS ([Errno 11002] getaddrinfo failed) |
| LISTA DE CANAIS | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| EPG: http://bit.ly/igorepg2016 | Variedades | HTTP 400 |
| iptvtools_107 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_175 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_94 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| Always Funny Videos | Variedades | Timeout (servidor não respondeu em 5s) |
| Bollygold | Variedades | Timeout (servidor não respondeu em 5s) |
| Golden Premier | Variedades | Timeout (servidor não respondeu em 5s) |
| Golden Premier 2 | Variedades | Timeout (servidor não respondeu em 5s) |
| Sonic | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TELEVISORA REGIONAL UNIMAR | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| LEQUIPE 21 | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| +MaisUm | Variedades | Timeout (servidor não respondeu em 5s) |
| 10 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: video/mp4) |
| Al Sunnah Al Nabawiyah TV | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Andes Television | Variedades | Timeout (servidor não respondeu em 5s) |
| Bjgtjme Películas Gratis | Variedades | Duplicado/Copiado (mesmo stream de 'Bjgtjme Películas Gratis - Nacional (BR)') |
| CNB American | Variedades | Duplicado/Copiado (mesmo stream de 'CNB American - Nacional (BR)') |
| Cadena TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal IPe | Variedades | Timeout de leitura do stream |
| EITB BASQUE Web | Variedades | Duplicado/Copiado (mesmo stream de 'EITB BASQUE Web - Nacional (BR)') |
| ENT Channel | Variedades | Duplicado/Copiado (mesmo stream de 'ENT Channel - Nacional (BR)') |
| ENT Family | Variedades | Duplicado/Copiado (mesmo stream de 'ENT Family - Nacional (BR)') |
| Got Talent Global - vários idiomas | Variedades | Sub-playlist HLS quebrada (HTTP 400) |
| IB3 Global Ⓨ | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Imperial Television | Variedades | Timeout (servidor não respondeu em 5s) |
| Juwelo | Variedades | Duplicado/Copiado (mesmo stream de 'Juwelo - Nacional (BR)') |
| Lista atualizada: | Variedades | HTTP 400 |
| MBC 4 | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| MC TV | Variedades | Timeout (servidor não respondeu em 5s) |
| MODUS Super PlutoTVs Darts | Variedades | Timeout (servidor não respondeu em 5s) |
| MTA2 Europe | Variedades | Duplicado/Copiado (mesmo stream de 'MTA2 Europe - Nacional (BR)') |
| More U - Plex | Variedades | Duplicado/Copiado (mesmo stream de 'More U - Plex - Nacional (BR)') |
| Multimedios Bajio Web | Variedades | Timeout (servidor não respondeu em 5s) |
| N+ MEDIA | Variedades | Sub-playlist HLS quebrada (HTTP 404) |
| ONCE.3 | Variedades | Duplicado/Copiado (mesmo stream de 'ONCE.3 - Nacional (BR)') |
| Omroep Brabant | Variedades | Duplicado/Copiado (mesmo stream de 'Omroep Brabant - Nacional (BR)') |
| Omroep P&M | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Pluto TV Animation | Variedades | Timeout (servidor não respondeu em 5s) |
| Qollasuyo TV | Variedades | Timeout (servidor não respondeu em 5s) |
| RBATV | Variedades | Duplicado/Copiado (mesmo stream de 'RBATV - Nacional (BR)') |
| RTS 1 | Variedades | Sub-playlist HLS quebrada (HTTP 403) |
| Ran Friul | Variedades | Timeout (servidor não respondeu em 5s) |
| San Pedro TV | Variedades | HTTP 404 |
| South Park: Stan Collection | Variedades | Timeout (servidor não respondeu em 5s) |
| Super Canal (Peru) | Variedades | Timeout (servidor não respondeu em 5s) |
| Super! Big Time Rush | Variedades | Timeout (servidor não respondeu em 5s) |
| Super! Star | Variedades | Timeout (servidor não respondeu em 5s) |
| TV+ Chincha | Variedades | Timeout (servidor não respondeu em 5s) |
| TVT | Variedades | Sub-playlist HLS quebrada (HTTP 301) |
| Telecolor | Variedades | Duplicado/Copiado (mesmo stream de 'Telecolor - Nacional (BR)') |
| Telesystem TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Television Tarapoto | Variedades | Timeout (servidor não respondeu em 5s) |
| The Pet Collective Brazil | Variedades | Timeout (servidor não respondeu em 5s) |
| Throwback | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| Uranio TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Wayra TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Wtv | Variedades | Timeout (servidor não respondeu em 5s) |
| Yurimaguas TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Yurivision | Variedades | Timeout (servidor não respondeu em 5s) |
| iptvtools_56 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| Balabol | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
| Blokbaster | Variedades | HTTP 403 |
| De Pelicula US | Variedades | Timeout de leitura do stream |
| Perviy otdel | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| Pes | Variedades | Conteúdo desconhecido/não-stream (Content-Type: application/vnd.apple.mpegurl) |
| Radio Rumba TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Peques TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal E | Variedades | Timeout (servidor não respondeu em 5s) |
| A Escrava_Isaura | Variedades | Duplicado/Copiado (mesmo stream de 'A Escrava_Isaura - Nacional (BR)') |
| A MELHOR LISTA DO MOMENTO | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Al Wousta | Variedades | Duplicado/Copiado (mesmo stream de 'Al Wousta - Nacional (BR)') |
| Alice Nevers | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 2 Misiones | Variedades | Timeout (servidor não respondeu em 5s) |
| Canal 2 de Ushuaia | Variedades | Timeout (servidor não respondeu em 5s) |
| Canale 21 | Variedades | Duplicado/Copiado (mesmo stream de 'Canale 21 - Nacional (BR)') |
| Canale 21 Extra | Variedades | Duplicado/Copiado (mesmo stream de 'Canale 21 Extra - Nacional (BR)') |
| Das Erste | Variedades | Duplicado/Copiado (mesmo stream de 'Das Erste - Nacional (BR)') |
| Dreiko TV | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Extra Tv | Variedades | Timeout (servidor não respondeu em 5s) |
| Fascino Tv | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| GQ | Variedades | Sub-playlist HLS quebrada (HTTP 504) |
| I Jefferson | Variedades | Timeout (servidor não respondeu em 5s) |
| Just For Laughs Gags | Variedades | Sub-playlist HLS quebrada (HTTP 504) |
| Justicia TV | Variedades | Duplicado/Copiado (mesmo stream de 'Justicia TV - Nacional (BR)') |
| Kanal 10 Sverige | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| MBC - Coreia do Sul | Variedades | Timeout (servidor não respondeu em 5s) |
| Mukbang - Coreia do Sul | Variedades | Duplicado/Copiado (mesmo stream de 'Mukbang - Coreia do Sul - Nacional (BR)') |
| Mukbang / Coreia do Sul 3 | Variedades | Duplicado/Copiado (mesmo stream de 'Mukbang / Coreia do Sul 3 - Nacional (BR)') |
| Mukbang / Coreia do Sul 4 | Variedades | Duplicado/Copiado (mesmo stream de 'Mukbang / Coreia do Sul 4 - Nacional (BR)') |
| NDR Niedersachsen Alemania DE | Variedades | Duplicado/Copiado (mesmo stream de 'NDR Niedersachsen Alemania DE - Nacional (BR)') |
| NZK Television | Variedades | Timeout (servidor não respondeu em 5s) |
| Naturescape | Variedades | Timeout de leitura do stream |
| Petlovers TV | Variedades | Duplicado/Copiado (mesmo stream de 'Petlovers TV Brasil - Nacional (BR)') |
| Pluto TV Scherzi e risate | Variedades | Timeout de leitura do stream |
| Powernation | Variedades | Sub-playlist HLS quebrada (HTTP 504) |
| PursuitUP | Variedades | Timeout (servidor não respondeu em 5s) |
| Rudaw | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| South Park Version Original | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Butters Collection (Germany) | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Into the Stars | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Into the Stars DK | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Into the Stars NO | Variedades | Timeout (servidor não respondeu em 5s) |
| South Park: Original Version | Variedades | Timeout (servidor não respondeu em 5s) |
| Stars - PlutoTVs & Secrets | Variedades | Timeout (servidor não respondeu em 5s) |
| Studio Pasco TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Sulle tracce del crimine | Variedades | Timeout (servidor não respondeu em 5s) |
| Super Simple Songs | Variedades | Duplicado/Copiado (mesmo stream de 'Super Simple Songs - Nacional (BR)') |
| TV38 Sudost-Niedersachen | Variedades | Timeout (servidor não respondeu em 5s) |
| Teletricolore Reggio | Variedades | Duplicado/Copiado (mesmo stream de 'Tele Tricolore') |
| The Shopping Channel | Variedades | Duplicado/Copiado (mesmo stream de 'The Shopping Channel - Nacional (BR)') |
| Universitaria TV | Variedades | Timeout (servidor não respondeu em 5s) |
| VR Canal 21 Nasca | Variedades | Timeout (servidor não respondeu em 5s) |
| Vogue | Variedades | Sub-playlist HLS quebrada (HTTP 504) |
| Wild Earth / África do Sul - Plex | Variedades | Duplicado/Copiado (mesmo stream de 'Wild Earth Safári Ao Vivo (HTTPS Nuvem)') |
| tagesschau24 | Variedades | Duplicado/Copiado (mesmo stream de 'tagesschau24 - Nacional (BR)') |
| CCTV-The First Theater | Variedades | Timeout (servidor não respondeu em 5s) |
| CINDIE TV | Variedades | Duplicado/Copiado (mesmo stream de 'CINDIE TV Cinema') |
| Charge! | Variedades | Timeout (servidor não respondeu em 5s) |
| La Fabulosa TV | Variedades | Timeout (servidor não respondeu em 5s) |
| GRJNGO | Variedades | Duplicado/Copiado (mesmo stream de 'GRJNGO - Nacional (BR)') |
| iptvtools_1 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| iptvtools_148 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_15 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| iptvtools_4 | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/jpeg) |
| Amazon Prime Video 02² | Variedades | Falha de rede/DNS ([Errno 11001] getaddrinfo failed) |
| Choppertown / link 2 | Variedades | Timeout (servidor não respondeu em 5s) |
| :Šport | Variedades | Timeout (servidor não respondeu em 5s) |
| Camp Spoopy | Variedades | Duplicado/Copiado (mesmo stream de 'Camp Spoopy - Nacional (BR)') |
| Ecclesia COPE España | Variedades | Timeout (servidor não respondeu em 5s) |
| Ecuavisa | Variedades | Timeout (servidor não respondeu em 5s) |
| Handystar | Variedades | Timeout (servidor não respondeu em 5s) |
| ICI Télévision / Canadá - francês e espanhol | Variedades | Timeout (servidor não respondeu em 5s) |
| LA NOVIA DE CHUCKY | Variedades | Timeout (servidor não respondeu em 5s) |
| NTV | Variedades | Duplicado/Copiado (mesmo stream de 'NTV - Nacional (BR)') |
| ONU Web TV | Variedades | Duplicado/Copiado (mesmo stream de 'ONU Web TV - Nacional (BR)') |
| Plena TV | Variedades | Duplicado/Copiado (mesmo stream de 'Plena TV - Nacional (BR)') |
| TELEMICRO | Variedades | Conteúdo desconhecido/não-stream (Content-Type: image/png) |
| TV+Pet | Variedades | Duplicado/Copiado (mesmo stream de 'TV+Pet Brasil') |
| TvPlay.it | Variedades | Duplicado/Copiado (mesmo stream de 'TvPlay.it - Nacional (BR)') |
| USA Today - Plex | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
| Weather Spy | Variedades | Duplicado/Copiado (mesmo stream de 'Weather Spy - Nacional (BR)') |
| downloadsdefimes.blogspot.com | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Aurora Media Films | Variedades | HTTP 404 |
| DAZN 3 Portugal - Portugal (PT) | Variedades | HTTP 404 |
| Antenna Sicilia | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Azione - Rakuten TV | Variedades | HTTP 404 |
| ENT Classic | Variedades | Duplicado/Copiado (mesmo stream de 'ENT Classic - Nacional (BR)') |
| ENT Extreme | Variedades | Duplicado/Copiado (mesmo stream de 'ENT Extreme - Nacional (BR)') |
| Gusto TV | Variedades | Timeout (servidor não respondeu em 5s) |
| Inazuma Eleven Go | Variedades | Timeout (servidor não respondeu em 5s) |
| RTP 2 Portugal - Portugal (PT) | Variedades | HTTP 404 |
| RTP Internacional (504p) - Portugal (PT) | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
| RTP1 | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
| RTP3 | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
| RTPA Asturias | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| Rakuten VIKI | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Revry | Variedades | Duplicado/Copiado (mesmo stream de 'Revry - Nacional (BR)') |
| SIC Alta Definicao - Portugal (PT) | Variedades | HTTP 404 |
| SIC Replay - Portugal (PT) | Variedades | HTTP 404 |
| TVI Reality | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| TVitape | Variedades | Timeout (servidor não respondeu em 5s) |
| V+ TVI | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Video Regione Sicilia | Variedades | Duplicado/Copiado (mesmo stream de 'Video Regione Sicilia - Nacional (BR)') |
| WeDo Big Stories | Variedades | Sub-playlist HLS quebrada (HTTP 400) |
| Lifetime Latin America Brazil | Variedades | Duplicado/Copiado (mesmo stream de 'Lifetime (Digital Leve)') |
| Star Channel (Colombia) | Variedades | HTTP 403 |
| Disney Channel Latin America North | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Disney Channel Latin America Panregional | Variedades | HTTP 403 |
| CGTN Español | Variedades | Timeout/erro ao abrir sub-playlist HLS (stream parado) |
| Love TV | Variedades | Timeout (servidor não respondeu em 5s) |
| NASA (NASA+ / contenido ) | Variedades | Retornou página HTML de erro/bloqueio em vez de mídia |
| TVLatinaSat | Variedades | Duplicado/Copiado (mesmo stream de 'TVLatinaSat Brasil - Nacional (BR)') |
| Unife TV | Variedades | Sub-playlist HLS inválida ou sem segmentos ativos |
