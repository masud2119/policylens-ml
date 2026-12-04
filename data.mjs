export const docs=[
['VPN-01','Remote access','vpn tunnel remote access from home gateway drops disconnects','If the VPN drops repeatedly, check whether the public internet works with the VPN disconnected. Reconnect once. If it still drops, file an IT ticket with the timestamp, client version, and error text. Never include credentials.'],
['ID-02','Account recovery','password forgot locked sign-in login reset credentials','Use the self-service password reset portal. If you cannot verify your identity, call the internal service desk. Support must never ask for your current password.'],
['MFA-03','Authenticator replacement','mfa phone changed new mobile second factor authenticator device token','If your old factor works, add the replacement in account settings and test it before removing the old one. If you lost the only factor, contact the service desk for identity verification.'],
['INC-04','Incident priority','outage severity production unavailable affected users p1 major incident','Declare P1 when a core service is down for all users with no workaround. Open the incident bridge, record impact, and page the on-call owner. Update the incident log every 30 minutes.'],
['SEC-05','Suspicious email','phishing suspicious email attachment malicious link message spoof','Use the mail client’s Report phishing button. Do not open attachments or forward the message. If you entered credentials, call security immediately and reset your password using the official portal.'],
['DATA-06','Data retention','retention logs records deletion archive keep days audit','Keep standard access logs for 90 days. Delete expired logs on the next scheduled cleanup unless an approved legal hold applies.'],
['REQ-07','Access requests','permissions database access request approval least privilege read-only role','Request the least-privilege role in the service portal. Include the system, business reason and requested end date. Manager and system owner approval are required.'],
['DEV-08','Production rollback','release deploy rollback failure previous version deployment revert','If a deployment causes sustained errors, pause the rollout. With the incident lead’s approval, revert to the last known healthy release and verify error rates before reopening traffic.'],
['HW-09','Laptop replacement','laptop hardware broken replacement boot battery charger asset','Open a hardware ticket with the asset tag and observed symptoms. For a swollen battery, stop using the device, unplug it if safe, and contact workplace support.'],
['BKP-10','Restore testing','backup disaster recovery restore snapshot test recovery point','Run a restore test every quarter in an isolated environment. Verify access, row counts and checksums; record the restore time and evidence in the recovery log.']
].map(([id,title,tags,body])=>({id,title,tags,body}));
export const training=[
['vpn keeps disconnecting','VPN-01'],['remote internet tunnel issues','VPN-01'],
['forgot my login password','ID-02'],['locked out reset credentials','ID-02'],
['change my mfa phone','MFA-03'],['replace authenticator factor','MFA-03'],
['major outage severity priority','INC-04'],['when to page p1','INC-04'],
['report suspicious email attachment','SEC-05'],['clicked phishing link','SEC-05'],
['how long keep access logs','DATA-06'],['records retention cleanup','DATA-06'],
['need read-only role approval','REQ-07'],['request database permissions','REQ-07'],
['revert failed deployment','DEV-08'],['rollback bad release','DEV-08'],
['laptop battery issue','HW-09'],['broken hardware asset','HW-09'],
['test backup snapshot recovery','BKP-10'],['restore verify checksums','BKP-10']
];
export const benchmark=[
['Tunnel keeps dropping while working remotely','VPN-01'],['My account is locked. Can I reset it?','ID-02'],
['I lost the only second factor for my account','MFA-03'],['All users are down and there is no workaround','INC-04'],
['A spoofed mail came with an attachment','SEC-05'],['When should expired access logs be deleted?','DATA-06'],
['Who must approve a least-privilege request?','REQ-07'],['Can we revert to a healthy version after sustained errors?','DEV-08'],
['What should I do with a swollen battery?','HW-09'],['How often must we exercise an isolated restore?','BKP-10'],
['What is the cafeteria lunch menu?',null],['Book a flight to Tokyo',null],['What is the capital city of Brazil?',null],['Recommend a birthday cake',null]
];

