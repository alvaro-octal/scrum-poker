import { NgClass } from '@angular/common';
import { Component, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { Helpers } from '../../../../helpers/helpers';
import { VoteInterface } from '../../../../interfaces/room/round/vote/vote.interface';
import { OptionRendererPipe } from '../../../../pipes/option/option.renderer.pipe';

const DOMAIN_CLASS_MAP: Record<string, string> = {
    '5ac88f08c180eb81348e58d9d5c074e5472c3abd170a493c2fdb33f5166de7f9': 'company-1',
    d8004e385d87d289b446f0dbd1781e36b321a1f506892904b11225a638011d54: 'company-2'
};

@Component({
    selector: 'app-vote',
    templateUrl: './vote.component.html',
    imports: [NgClass, OptionRendererPipe],
    styleUrls: ['./vote.component.scss']
})
export class VoteComponent implements OnInit {
    protected initials: WritableSignal<string | undefined> = signal(undefined);
    protected companyClass: WritableSignal<string | undefined> = signal(undefined);

    @Input({ required: true }) vote: VoteInterface | undefined;
    @Input({ required: true }) flipped: boolean | undefined;

    ngOnInit(): void {
        if (!this.vote) {
            console.error('No vote has been provided');
            return;
        } else if (!this.vote.user.displayName) {
            console.warn('Provided user does not have displayName');
            return;
        }

        const names = this.vote.user.displayName.split(' ');
        let initials = names[0].substring(0, 1).toUpperCase();

        if (names.length > 1) {
            initials += ` ${names[names.length - 1].substring(0, 5).toUpperCase()}`;
        }

        const domain = this.vote.user.email?.split('@')[1]?.trim().toLowerCase();
        this.companyClass.set(domain ? DOMAIN_CLASS_MAP[Helpers.sha256(domain)] : undefined);

        this.initials.set(initials);
    }
}
