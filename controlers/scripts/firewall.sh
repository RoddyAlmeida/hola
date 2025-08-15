#!/bin/bash
sudo firewall-cmd --zone=dmz --list-all
sudo firewall-cmd --zone=internal --list-all
sudo firewall-cmd --zone=work --list-all
