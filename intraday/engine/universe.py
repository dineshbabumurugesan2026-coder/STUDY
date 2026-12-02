"""Stock universe: Nifty 50, Nifty Next 50 (=> Nifty 100), Midcap, Smallcap - grouped by sector.

Edit this list to add / remove stocks. Symbol = NSE symbol (Yahoo uses SYMBOL.NS).
cap: N50 = Nifty 50, N100 = Nifty Next 50 (part of Nifty 100), MID = Midcap 150, SMALL = Smallcap 250.
"""

UNIVERSE = [
    # ---- Banking & Financials ----
    ("HDFCBANK", "HDFC Bank", "Banking", "N50"),
    ("ICICIBANK", "ICICI Bank", "Banking", "N50"),
    ("SBIN", "State Bank of India", "Banking", "N50"),
    ("KOTAKBANK", "Kotak Mahindra Bank", "Banking", "N50"),
    ("AXISBANK", "Axis Bank", "Banking", "N50"),
    ("INDUSINDBK", "IndusInd Bank", "Banking", "N50"),
    ("BANKBARODA", "Bank of Baroda", "Banking", "N100"),
    ("PNB", "Punjab National Bank", "Banking", "N100"),
    ("CANBK", "Canara Bank", "Banking", "N100"),
    ("FEDERALBNK", "Federal Bank", "Banking", "MID"),
    ("IDFCFIRSTB", "IDFC First Bank", "Banking", "MID"),
    ("AUBANK", "AU Small Finance Bank", "Banking", "MID"),
    ("KARURVYSYA", "Karur Vysya Bank", "Banking", "SMALL"),
    ("CUB", "City Union Bank", "Banking", "SMALL"),
    ("BAJFINANCE", "Bajaj Finance", "Financials", "N50"),
    ("BAJAJFINSV", "Bajaj Finserv", "Financials", "N50"),
    ("SHRIRAMFIN", "Shriram Finance", "Financials", "N50"),
    ("SBILIFE", "SBI Life Insurance", "Financials", "N50"),
    ("HDFCLIFE", "HDFC Life Insurance", "Financials", "N50"),
    ("JIOFIN", "Jio Financial Services", "Financials", "N50"),
    ("CHOLAFIN", "Cholamandalam Finance", "Financials", "N100"),
    ("PFC", "Power Finance Corp", "Financials", "N100"),
    ("RECLTD", "REC Ltd", "Financials", "N100"),
    ("MUTHOOTFIN", "Muthoot Finance", "Financials", "MID"),
    ("MANAPPURAM", "Manappuram Finance", "Financials", "MID"),
    ("BSE", "BSE Ltd", "Financials", "MID"),
    ("ANGELONE", "Angel One", "Financials", "SMALL"),
    ("CDSL", "CDSL", "Financials", "SMALL"),
    # ---- IT ----
    ("TCS", "Tata Consultancy Services", "IT", "N50"),
    ("INFY", "Infosys", "IT", "N50"),
    ("HCLTECH", "HCL Technologies", "IT", "N50"),
    ("WIPRO", "Wipro", "IT", "N50"),
    ("TECHM", "Tech Mahindra", "IT", "N50"),
    ("LTIM", "LTIMindtree", "IT", "N100"),
    ("PERSISTENT", "Persistent Systems", "IT", "MID"),
    ("COFORGE", "Coforge", "IT", "MID"),
    ("MPHASIS", "Mphasis", "IT", "MID"),
    ("KPITTECH", "KPIT Technologies", "IT", "MID"),
    ("TATAELXSI", "Tata Elxsi", "IT", "SMALL"),
    ("BSOFT", "Birlasoft", "IT", "SMALL"),
    # ---- Auto ----
    ("MARUTI", "Maruti Suzuki", "Auto", "N50"),
    ("M&M", "Mahindra & Mahindra", "Auto", "N50"),
    ("TMPV", "Tata Motors Passenger Vehicles", "Auto", "N50"),
    ("BAJAJ-AUTO", "Bajaj Auto", "Auto", "N50"),
    ("EICHERMOT", "Eicher Motors", "Auto", "N50"),
    ("HEROMOTOCO", "Hero MotoCorp", "Auto", "N50"),
    ("TVSMOTOR", "TVS Motor", "Auto", "N100"),
    ("ASHOKLEY", "Ashok Leyland", "Auto", "MID"),
    ("BHARATFORG", "Bharat Forge", "Auto", "MID"),
    ("SONACOMS", "Sona BLW", "Auto", "SMALL"),
    # ---- Energy, Oil & Gas, Power ----
    ("RELIANCE", "Reliance Industries", "Energy", "N50"),
    ("ONGC", "ONGC", "Energy", "N50"),
    ("BPCL", "BPCL", "Energy", "N50"),
    ("COALINDIA", "Coal India", "Energy", "N50"),
    ("NTPC", "NTPC", "Power", "N50"),
    ("POWERGRID", "Power Grid", "Power", "N50"),
    ("ADANIGREEN", "Adani Green Energy", "Power", "N100"),
    ("TATAPOWER", "Tata Power", "Power", "N100"),
    ("IOC", "Indian Oil", "Energy", "N100"),
    ("GAIL", "GAIL", "Energy", "N100"),
    ("NHPC", "NHPC", "Power", "MID"),
    ("SUZLON", "Suzlon Energy", "Power", "MID"),
    ("IREDA", "IREDA", "Power", "SMALL"),
    # ---- FMCG & Consumer ----
    ("HINDUNILVR", "Hindustan Unilever", "FMCG", "N50"),
    ("ITC", "ITC", "FMCG", "N50"),
    ("NESTLEIND", "Nestle India", "FMCG", "N50"),
    ("BRITANNIA", "Britannia", "FMCG", "N50"),
    ("TATACONSUM", "Tata Consumer", "FMCG", "N50"),
    ("DABUR", "Dabur", "FMCG", "N100"),
    ("GODREJCP", "Godrej Consumer", "FMCG", "N100"),
    ("TITAN", "Titan", "Consumer", "N50"),
    ("ASIANPAINT", "Asian Paints", "Consumer", "N50"),
    ("TRENT", "Trent", "Consumer", "N50"),
    ("DMART", "Avenue Supermarts", "Consumer", "N100"),
    ("ETERNAL", "Eternal (Zomato)", "Consumer", "N50"),
    ("VOLTAS", "Voltas", "Consumer", "MID"),
    ("DIXON", "Dixon Technologies", "Consumer", "MID"),
    ("KALYANKJIL", "Kalyan Jewellers", "Consumer", "SMALL"),
    # ---- Pharma & Healthcare ----
    ("SUNPHARMA", "Sun Pharma", "Pharma", "N50"),
    ("CIPLA", "Cipla", "Pharma", "N50"),
    ("DRREDDY", "Dr Reddy's", "Pharma", "N50"),
    ("APOLLOHOSP", "Apollo Hospitals", "Pharma", "N50"),
    ("DIVISLAB", "Divi's Labs", "Pharma", "N100"),
    ("TORNTPHARM", "Torrent Pharma", "Pharma", "N100"),
    ("LUPIN", "Lupin", "Pharma", "MID"),
    ("AUROPHARMA", "Aurobindo Pharma", "Pharma", "MID"),
    ("GLENMARK", "Glenmark", "Pharma", "SMALL"),
    ("LAURUSLABS", "Laurus Labs", "Pharma", "SMALL"),
    # ---- Metals & Mining ----
    ("TATASTEEL", "Tata Steel", "Metals", "N50"),
    ("JSWSTEEL", "JSW Steel", "Metals", "N50"),
    ("HINDALCO", "Hindalco", "Metals", "N50"),
    ("VEDL", "Vedanta", "Metals", "N100"),
    ("SAIL", "SAIL", "Metals", "MID"),
    ("NATIONALUM", "National Aluminium", "Metals", "MID"),
    ("NMDC", "NMDC", "Metals", "MID"),
    ("HINDCOPPER", "Hindustan Copper", "Metals", "SMALL"),
    # ---- Infra, Capital Goods, Defence ----
    ("LT", "Larsen & Toubro", "Infra", "N50"),
    ("ADANIPORTS", "Adani Ports", "Infra", "N50"),
    ("ADANIENT", "Adani Enterprises", "Infra", "N50"),
    ("ULTRACEMCO", "UltraTech Cement", "Infra", "N50"),
    ("GRASIM", "Grasim", "Infra", "N50"),
    ("BEL", "Bharat Electronics", "Defence", "N50"),
    ("HAL", "Hindustan Aeronautics", "Defence", "N100"),
    ("SIEMENS", "Siemens", "Infra", "N100"),
    ("ABB", "ABB India", "Infra", "N100"),
    ("BHEL", "BHEL", "Infra", "MID"),
    ("MAZDOCK", "Mazagon Dock", "Defence", "MID"),
    ("COCHINSHIP", "Cochin Shipyard", "Defence", "SMALL"),
    ("IRFC", "IRFC", "Infra", "N100"),
    ("RVNL", "Rail Vikas Nigam", "Infra", "MID"),
    ("IRCON", "IRCON", "Infra", "SMALL"),
    ("NBCC", "NBCC", "Infra", "SMALL"),
    # ---- Telecom & Media ----
    ("BHARTIARTL", "Bharti Airtel", "Telecom", "N50"),
    ("INDUSTOWER", "Indus Towers", "Telecom", "MID"),
    ("IDEA", "Vodafone Idea", "Telecom", "MID"),
    # ---- Realty ----
    ("DLF", "DLF", "Realty", "N100"),
    ("GODREJPROP", "Godrej Properties", "Realty", "MID"),
    ("OBEROIRLTY", "Oberoi Realty", "Realty", "MID"),
    ("NCC", "NCC", "Realty", "SMALL"),
]

INDICES = [
    ("^NSEI", "Nifty 50"),
    ("^NSEBANK", "Bank Nifty"),
    ("^CNXIT", "Nifty IT"),
    ("NIFTY_MIDCAP_100.NS", "Nifty Midcap 100"),
    ("^INDIAVIX", "India VIX"),
]

CAP_LABEL = {"N50": "Nifty 50", "N100": "Nifty Next 50 (Nifty 100)", "MID": "Midcap", "SMALL": "Smallcap"}


def yahoo_symbol(sym: str) -> str:
    return sym if sym.startswith("^") or sym.endswith(".NS") else f"{sym}.NS"


def by_symbol():
    return {s: {"symbol": s, "name": n, "sector": sec, "cap": cap} for s, n, sec, cap in UNIVERSE}
